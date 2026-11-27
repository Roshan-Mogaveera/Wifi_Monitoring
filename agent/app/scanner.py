import re
import subprocess
import shutil
from typing import Dict, Any, List, Optional


def run_command(cmd: List[str], timeout: float = 10.0) -> str:
    """Run a system command and return output string safely."""
    try:
        res = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            timeout=timeout,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        return res.stdout or ""
    except Exception as exc:
        return ""


def get_current_wifi_interface() -> Dict[str, Any]:
    """
    Parse 'netsh wlan show interfaces' on Windows.
    Returns real connected Wi-Fi metrics or offline fallback.
    """
    output = run_command(["netsh", "wlan", "show", "interfaces"])
    if not output or "There is no wireless interface" in output:
        return {
            "connected": False,
            "status": "No wireless interface detected",
            "ssid": None,
            "bssid": None,
            "signal_percent": 0,
            "rssi_dbm": -100,
            "rssi_is_estimated": True,
            "band": None,
            "channel": None,
            "radio_type": None,
            "adapter_name": None,
            "link_speed_mbps": 0.0,
            "connection_status": "disconnected",
        }

    data: Dict[str, Any] = {
        "connected": False,
        "adapter_name": None,
        "connection_status": "disconnected",
        "ssid": None,
        "bssid": None,
        "signal_percent": None,
        "rssi_dbm": None,
        "rssi_is_estimated": False,
        "band": None,
        "channel": None,
        "radio_type": None,
        "link_speed_mbps": None,
        "receive_rate_mbps": None,
        "transmit_rate_mbps": None,
    }

    for line in output.splitlines():
        line = line.strip()
        if not line or ":" not in line:
            continue
        parts = line.split(":", 1)
        key = parts[0].strip().lower()
        val = parts[1].strip()

        if key == "name":
            data["adapter_name"] = val
        elif key == "description" and not data.get("adapter_description"):
            data["adapter_description"] = val
        elif key == "state":
            data["connection_status"] = val
            data["connected"] = val.lower() == "connected"
        elif key == "ssid":
            data["ssid"] = val
        elif key in ("bssid", "ap bssid"):
            data["bssid"] = val
        elif key == "signal":
            pct = re.sub(r"[^\d]", "", val)
            if pct:
                data["signal_percent"] = int(pct)
        elif key == "rssi":
            # If netsh outputs RSSI directly
            clean_rssi = re.search(r"-?\d+", val)
            if clean_rssi:
                data["rssi_dbm"] = int(clean_rssi.group(0))
        elif key == "band":
            data["band"] = val
        elif key == "channel":
            ch = re.search(r"\d+", val)
            if ch:
                data["channel"] = int(ch.group(0))
        elif key == "radio type":
            data["radio_type"] = val
        elif key == "receive rate (mbps)":
            rate = re.search(r"[\d\.]+", val)
            if rate:
                data["receive_rate_mbps"] = float(rate.group(0))
        elif key == "transmit rate (mbps)":
            rate = re.search(r"[\d\.]+", val)
            if rate:
                data["transmit_rate_mbps"] = float(rate.group(0))

    # Link speed computation
    rates = [r for r in [data.get("receive_rate_mbps"), data.get("transmit_rate_mbps")] if r is not None]
    if rates:
        data["link_speed_mbps"] = max(rates)

    # Estimate RSSI if not provided by netsh
    if data.get("signal_percent") is not None and data.get("rssi_dbm") is None:
        # Standard formula: RSSI ~= (signal_percent / 2) - 100
        data["rssi_dbm"] = int((data["signal_percent"] / 2) - 100)
        data["rssi_is_estimated"] = True

    return data


def get_nearby_networks() -> List[Dict[str, Any]]:
    """
    Parse 'netsh wlan show networks mode=bssid' to list visible Wi-Fi access points.
    """
    output = run_command(["netsh", "wlan", "show", "networks", "mode=bssid"], timeout=8.0)
    networks: List[Dict[str, Any]] = []

    current_ssid: Optional[str] = None
    current_net: Optional[Dict[str, Any]] = None

    for line in output.splitlines():
        line = line.strip()
        if not line:
            continue

        ssid_match = re.match(r"^SSID\s+\d+\s*:\s*(.*)$", line, re.IGNORECASE)
        if ssid_match:
            current_ssid = ssid_match.group(1).strip() or "Hidden Network"
            continue

        bssid_match = re.match(r"^BSSID\s+\d+\s*:\s*([0-9a-fA-F:-]+)$", line, re.IGNORECASE)
        if bssid_match:
            if current_net:
                networks.append(current_net)
            current_net = {
                "ssid": current_ssid,
                "bssid": bssid_match.group(1).strip(),
                "signal_percent": 0,
                "rssi_dbm": -100,
                "channel": None,
                "band": None,
                "radio_type": None,
            }
            continue

        if current_net:
            if ":" in line:
                k, v = [x.strip() for x in line.split(":", 1)]
                kl = k.lower()
                if "signal" in kl:
                    sig = re.sub(r"[^\d]", "", v)
                    if sig:
                        current_net["signal_percent"] = int(sig)
                        current_net["rssi_dbm"] = int((int(sig) / 2) - 100)
                elif "channel" in kl:
                    ch = re.search(r"\d+", v)
                    if ch:
                        current_net["channel"] = int(ch.group(0))
                elif "band" in kl:
                    current_net["band"] = v
                elif "radio type" in kl:
                    current_net["radio_type"] = v

    if current_net:
        networks.append(current_net)

    return networks


def run_ping_test(target: str = "8.8.8.8", count: int = 4) -> Dict[str, Any]:
    """
    Run Windows ping test and extract latency metrics and packet loss.
    """
    # Safe validation of target to prevent command injection
    target_clean = re.sub(r"[^a-zA-Z0-9\.-]", "", target) or "8.8.8.8"
    count_clean = min(max(int(count), 1), 10)

    output = run_command(["ping", "-n", str(count_clean), target_clean], timeout=12.0)

    stats: Dict[str, Any] = {
        "target": target_clean,
        "count": count_clean,
        "packet_loss_pct": 100.0,
        "latency_min_ms": None,
        "latency_avg_ms": None,
        "latency_max_ms": None,
        "success": False,
    }

    # Extract packet loss
    loss_match = re.search(r"\((\d+)%\s*loss\)", output, re.IGNORECASE)
    if loss_match:
        stats["packet_loss_pct"] = float(loss_match.group(1))

    # Extract round trip times (Minimum = 20ms, Maximum = 61ms, Average = 46ms)
    time_match = re.search(
        r"Minimum\s*=\s*(\d+)ms.*?Maximum\s*=\s*(\d+)ms.*?Average\s*=\s*(\d+)ms",
        output,
        re.DOTALL | re.IGNORECASE,
    )
    if time_match:
        stats["latency_min_ms"] = float(time_match.group(1))
        stats["latency_max_ms"] = float(time_match.group(2))
        stats["latency_avg_ms"] = float(time_match.group(3))
        stats["success"] = stats["packet_loss_pct"] < 100.0

    return stats
