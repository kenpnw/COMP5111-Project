import ScrollFloat from "../Component/Scroll.jsx";
import LightRays from '../Component/Light.jsx';
// import Tom from "../assets/Tom.png"
// import Ken from "../assets/Ken.png"
// import Bin from "../assets/Bin.png"

export default function AboutPage() {
    return (
        <>
            {/* [!!] 2. 背景层已更新 [!!] */}
            <div
                style={{
                    position: "fixed",
                    inset: 0,
                    // background: "#0d1117", // [!] 旧背景已移除
                    zIndex: 0
                }}
            >
                {/* [!!] 3. LightRays 组件已粘贴到此处 */}
                <LightRays
                    raysOrigin="top-center"
                    raysColor="#00ffff"
                    raysSpeed={1.5}
                    lightSpread={0.8}
                    rayLength={1.2}
                    followMouse={true}
                    mouseInfluence={0.1}
                    noiseAmount={0.1}
                    distortion={0.05}
                    className="custom-rays"
                />
            </div>

            {/* 内容层 (z-index: 1) */}
            <div style={{
                position: "relative", // 必须有 position
                zIndex: 1,           // 必须高于背景
                color: "#fff",
                paddingTop: "120px"
            }}>

                {/* 1. 欢迎/引导区域 */}
                <div style={{
                    height: "80vh", // 占满大部分屏幕，引导用户滚动
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "top center",
                    alignItems: "center",
                    textAlign: "center"
                }}>
                    <h1 style={{ fontSize: "2.5rem", fontWeight: "bold" }}>About Our Team</h1>
                    <p style={{ fontSize: "1.2rem", marginTop: "1rem" }}>Scroll Down，explore our mission</p>
                </div>


                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <ScrollFloat
                        animationDuration={1}
                        ease="back.inOut(2)"
                        scrollStart="top bottom-=20%"
                        scrollEnd="bottom center"
                        stagger={0.03}
                    >
                        Our Mission
                    </ScrollFloat>

                    <ScrollFloat
                        animationDuration={1}
                        ease="back.inOut(2)"
                        scrollStart="top bottom-=20%"
                        scrollEnd="bottom center"
                        stagger={0.03}
                    >
                        Zero Hunger
                    </ScrollFloat>
                </div>


                <div style={{
                    width: "90%",
                    maxWidth: "800px", // 限制最大宽度，提高可读性
                    margin: "0 auto",      // 居中
                    paddingBottom: "100vh", // 在底部留出大量空间，确保可以滚过动画
                    fontSize: "1.1rem",
                    lineHeight: "1.7"
                }}>
                    <p>
                        "Zero Hunger" is more than just a slogan; it is one of the core UN Sustainable Development Goals and a driving force behind our project.
                    </p>
                    <p>
                        Our project aims to identify problems in the first instance by using computer vision to diagnose diseased plants.
                    </p>
                    <p>
                        We believe that technology is a key tool for solving this global challenge. By using AI, we hope to be able to:
                    </p>
                    <ul style={{ paddingLeft: "20px", listStyle: "disc" }}>
                        <h2>提高粮食分配的效率。</h2>
                        <h2>减少食物浪费。</h2>
                        <h2>为最需要帮助的群体提供即时支持。</h2>
                    </ul>




                    {/*
                      [!!] 团队介绍部分已修改 [!!]
                    */}
                    <div className="team-section" style={{
                        marginTop: '150px',
                        width: '100%',
                    }}>

                        {/* "Meet Our Team" 标题 (代码不变) */}
                        <div style={{
                            marginBottom: '150px',
                            textAlign: 'center'
                        }}>
                            <ScrollFloat
                                animationDuration={1}
                                ease="back.inOut(2)"
                                scrollStart="top bottom-=20%"
                                scrollEnd="bottom center"
                                stagger={0.03}
                            >
                                The Team
                            </ScrollFloat>
                        </div>

                        {/* [!!] 2. Tom: (图+名)在左, (文)在右 [!!] */}
                        <div className="tom-row" style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'flex-start',
                            gap: '30px',
                            width: '100%'
                        }}>
                            {/* 左侧 (图片 + 名字) */}
                            <div style={{ flex: 1, minWidth: '300px', textAlign: 'center' }}>
                                {/*<img src={Tom} alt="Tom" style={{*/}
                                {/*    width: '100%',*/}
                                {/*    height: 'auto',*/}
                                {/*    borderRadius: '8px'*/}
                                {/*}} />*/}
                                {/* [!] 名字移到了图片下方 */}
                                <h4 style={{ marginTop: '15px', fontSize: '1.4rem' }}>Tom</h4>
                            </div>
                            {/* 右侧 (文字) */}
                            <div style={{ flex: 1, minWidth: '300px' }}>
                                {/* [!] 名字已从此
                                处移除 */}
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Tom 的介绍文字。]
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Tom 的介绍文字。]
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Tom 的介绍文字。]
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Tom 的介绍文字。]
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Tom 的介绍文字。]
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Tom 的介绍文字。]
                                </p>
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Tom 的介绍文字。]
                                </p>

                            </div>
                        </div>

                        {/* [!!] 3. Ken: (文)在左, (图+名)在右 [!!] */}
                        <div className="ken-row" style={{
                            marginTop: '100px', // [!] 间距不变
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'flex-start',
                            gap: '30px',
                            width: '100%'
                        }}>
                            {/* 左侧 (文字) */}
                            <div style={{ flex: 1, minWidth: '300px' }}>
                                {/* [!] 名字已从此
                                处移除 */}
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Ken 的介绍文字。]
                                </p>
                            </div>
                            {/* 右侧 (图片 + 名字) */}
                            <div style={{ flex: 1, minWidth: '300px', textAlign: 'center' }}>
                                {/*<img src={Ken} alt="Ken" style={{*/}
                                {/*    width: '100%',*/}
                                {/*    height: 'auto',*/}
                                {/*    borderRadius: '8px'*/}
                                {/*}} />*/}
                                {/* [!] 名字移到了图片下方 */}
                                <h4 style={{ marginTop: '15px', fontSize: '1.4rem' }}>Ken</h4>
                            </div>
                        </div>

                        {/* [!!] 4. Bin: (图+名)在左, (文)在右 [!!] */}
                        <div className="bin-row" style={{
                            marginTop: '100px', // [!] 间距不变
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'flex-start',
                            gap: '30px',
                            width: '100%'
                        }}>
                            {/* 左侧 (图片 + 名字) */}
                            <div style={{ flex: 1, minWidth: '300px', textAlign: 'center' }}>
                                {/*<img src={Bin} alt="Bin" style={{*/}
                                {/*    width: '100%',*/}
                                {/*    height: 'auto',*/}
                                {/*    borderRadius: '8px'*/}
                                {/*}} />*/}
                                {/* [!] 名字移到了图片下方 */}
                                <h4 style={{ marginTop: '1px', fontSize: '1.4rem' }}>Bin</h4>
                            </div>
                            {/* 右侧 (文字) */}
                            <div style={{ flex: 1, minWidth: '300px' }}>
                                {/* [!] 名字已从此
                                处移除 */}
                                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#ccc' }}>
                                    [在这里输入 Bin 的介绍文字。]
                                </p>
                            </div>
                        </div>

                    </div>


                    {/* ... 原有的占位符 ... */}
                    <p style={{ marginTop: '80px' }}>
                        [... 在这里添加更多关于团队、愿景、技术栈等的详细信息 ...]
                    </p>
                    {/* ... 更多内容 ... */}
                </div>

            </div>
        </>
    );
}