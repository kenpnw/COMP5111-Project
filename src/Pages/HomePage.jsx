import Silk from "../Component/Background";

export default function HomePage() {
    return (
        <>
            <div style={{ position: "fixed", inset: 0, zIndex: 0 }}>
                <Silk />
            </div>

            <div style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "top center",
                color: "#fff",
                position: "relative", // <--- 添加这个
                zIndex: 1
            }}>
                <h1>This is my Front-end</h1>
            </div>
        </>
    );
}
