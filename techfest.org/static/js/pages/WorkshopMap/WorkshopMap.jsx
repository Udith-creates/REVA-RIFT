// ScheduleTable.jsx
import styles from "./WorkshopMap.module.css";
const tableData = [
    ["Venue", "Day 0 - 21", "Day 1 - 22", "Day 2 - 23", "Day 3 - 24"],
    ["LA 001", "AI Slot 1", "AI Slot 1", "AI Slot 3", "AI Slot 3"],
    ["LA 002", "AI Slot 2", "AI Slot 2", "Data Science", "Data Science"],
    ["LA 201", "ML Slot 1", "ML Slot 1", "ML Slot 2", "ML Slot 2"],
    ["LA 202", "-", "Blixathon", "Blixathon", "Blixathon"],
    ["LC 001", "SUMMIT", "SUMMIT", "SUMMIT", "-"],
    ["LC 002", "OLL", "-", "Web Development", "Web Development"],
    [
        "LC 101",
        "UI/UX Design",
        "UI/UX Design",
        "Web Development",
        "Web Development",
    ],
    ["LC 102", "LLM", "LLM", "ML (Slot 3)", "ML (Slot 3)"],
    ["LC 201", "Algo Trading", "Stock Market", "Stock Market", "-"],
    ["LC 202", "IoT", "IoT", "AI", "AI"],
    [
        "LC 301",
        "Ethical Hacking",
        "Ethical Hacking",
        "LLM (Slot 3)",
        "LLM (Slot 3)",
    ],
    [
        "LC 302",
        "Ethical Hacking",
        "Ethical Hacking",
        "Quadcopter",
        "Quadcopter",
    ],
    [
        "LH 101",
        "Cloud Computing",
        "Cloud Computing",
        "Data Science",
        "Data Science",
    ],
    ["LH 102", "Robotics", "Robotics", "-", "-"],
    [
        "LH 301",
        "Prompt Engineering",
        "Prompt Engineering",
        "Cybersecurity",
        "Business Analytics",
    ],
    ["LH 302", "LLM", "LLM", "AWS ImpactX", "-"],
    ["IC 1", "Android Dev", "Android Dev", "AutoCAD", "AutoCAD"],
    ["IC 2", "Game Dev", "Game Dev", "Blockchain", "Blockchain"],
    [
        "IC 3",
        "Personal Finance",
        "Personal Finance",
        "Electric Vehicles (EV)",
        "Electric Vehicles (EV)",
    ],
    [
        "Event / Competition",
        "Day 0 (21st)",
        "Day 1 (22nd)",
        "Day 2 (23rd)",
        "Day 3 (24th)",
    ],
    ["Aarohan", "LT001 - LT003", "-", "-", "-"],
    ["AI Eduthon", "-", "-", "LT201", "-"],
    ["Cozmoclench", "-", "LA Foyer", "LA Foyer", "LA Foyer"],
    ["Codecode", "-", "-", "LT204 - LT206 (Wildcard)", "LT204"],
    ["Digital Marketing", "-", "-", "-", "LT106"],
    ["Innovation Challe", "-", "LT302", "-", "-"],
    ["JFS", "-", "LT204 - LT206", "-", "-"],
    ["JS Algo Trading", "-", "-", "-", "LT201"],
    ["MATLAB", "LT106", "LT106", "-", "-"],
    ["Meshmerize", "-", "LT104, LT105", "LT105", "LT105"],
    [
        "MUN",
        "-",
        "-",
        "LT001-006, LT101-104, LT302-306",
        "LT001-006, LT101-104, LT302-306",
    ],
    ["Murf Hackathon", "-", "LT001, LT002", "-", "-"],
    ["NIC", "-", "-", "LT106", "-"],
    ["Packedge", "-", "-", "-", "LT202, LT203"],
    ["Panchayati Raj", "-", "LT201 - LT203", "-", "-"],
    ["Pokemon", "LT301", "LT301", "-", "-"],
    ["Safetronics", "-", "LT004 - LT006", "-", "-"],
    ["SparkX", "-", "LT304 - LT306", "-", "-"],
    ["Zerve AI", "-", "-", "LT203", "-"],
];
export default function ScheduleTable() {
    return (
        <div className={styles.wrapper}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Venue</th>
                        <th>Day 0 - 21</th>
                        <th>Day 1 - 22</th>
                        <th>Day 2 - 23</th>
                        <th>Day 3 - 24</th>
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((row, i) => (
                        <tr key={i}>
                            {row.map((cell, j) => (
                                <td key={j}>{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
