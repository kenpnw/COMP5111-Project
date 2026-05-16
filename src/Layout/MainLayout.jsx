import StaggeredMenu from "../Component/StaggeredMenu";

const menuItems = [
    { label: "Home", link: "/home" },
    { label: "About", link: "/about" },
    { label: "Start", link: "/start" },
    { label: "Chat", link: "/chatbot" },
    { label: "board", link: "/graph" },
];

const socialItems = [
];

export default function MainLayout({ children }) {
    return (
        // [!!] 1. 移除 pointerEvents: "none"，否则整个页面都点不动
        <div style={{ width: "100%", height: "100vh", position: "relative" }}>

            {/* 全局菜单 — zIndex 设为最高 */}
            <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 10000, pointerEvents: "none" }}>
                <StaggeredMenu
                    position="right"
                    isFixed={true}
                    items={menuItems}
                    socialItems={socialItems}
                    displaySocials={false}
                    displayItemNumbering={true}
                    menuButtonColor="#fff"
                    openMenuButtonColor="#000"
                    changeMenuColorOnOpen={true}
                    colors={['#B19EEF', '#5227FF']}
                    accentColor="#ff6b6b"
                />
            </div>

            {/* 页面内容 — 正常显示 */}
            <div style={{ width: "100%", height: "100%", pointerEvents: "auto" }}>
                {children}
            </div>
        </div>
    );
}