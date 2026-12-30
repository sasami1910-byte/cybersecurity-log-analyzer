
const logs = [
    { user: "admin", status: "Failed", ip: "192.168.1.10" },
    { user: "john", status: "Success", ip: "192.168.1.11" },
    { user: "admin", status: "Failed", ip: "192.168.1.10" },
    { user: "admin", status: "Failed", ip: "192.168.1.10" },
    { user: "sami", status: "Success", ip: "192.168.1.12" },
    { user: "guest", status: "Failed", ip: "192.168.1.15" }
];

function analyzeLogs() {
    let total = logs.length;
    let failed = logs.filter(log => log.status === "Failed").length;

    let ipCount = {};

    logs.forEach(log => {
        if (log.status === "Failed") {
            ipCount[log.ip] = (ipCount[log.ip] || 0) + 1;
        }
    });

    let suspicious = Object.keys(ipCount).filter(
        ip => ipCount[ip] >= 3
    );

    document.getElementById("total").textContent = total;
    document.getElementById("failed").textContent = failed;
    document.getElementById("alerts").textContent = suspicious.length;

    let output = "<h3>Security Analysis Results</h3>";

    logs.forEach(log => {
        output += `<p>User: ${log.user} | Status: ${log.status} | IP: ${log.ip}</p>`;
    });

    output += "<h3>Security Alerts</h3>";

    if (suspicious.length > 0) {
        suspicious.forEach(ip => {
            output += `<p style="color:#ff6666">
                ⚠ Suspicious activity detected from IP: ${ip}
                (${ipCount[ip]} failed attempts)
            </p>`;
        });
    } else {
        output += "<p>No suspicious activity detected.</p>";
    }

    document.getElementById("results").innerHTML = output;
}
