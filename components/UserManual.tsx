import React from 'react';
import { Studio } from '../types';
import { Image, Film, FlaskConical, Headphones, Mic, Sparkles, BookOpen, ChevronRight, Zap } from 'lucide-react';

interface UserManualProps {
    setActiveStudio: (studio: Studio) => void;
}

const ManualSection: React.FC<{ icon: React.ReactNode; title: string; description: string; steps: string[]; onClick: () => void }> = ({ icon, title, description, steps, onClick }) => (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group">
        <div className="flex items-center mb-4">
            <div className="p-3 bg-cyan-900/30 rounded-xl text-cyan-400 mr-4 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all">
                {icon}
            </div>
            <div>
                <h3 className="text-xl font-bold text-white font-sci-fi tracking-wide">{title}</h3>
                <p className="text-sm text-slate-400">{description}</p>
            </div>
        </div>
        <ul className="space-y-2 mb-6 text-sm text-slate-300">
            {steps.map((step, index) => (
                <li key={index} className="flex items-start">
                    <span className="text-cyan-500 mr-2 font-bold">{index + 1}.</span>
                    {step}
                </li>
            ))}
        </ul>
        <button onClick={onClick} className="btn-glass w-full py-2.5 flex items-center justify-center font-semibold text-sm group-hover:bg-cyan-600/30 transition-colors">
            Launch {title} <ChevronRight size={16} className="ml-1" />
        </button>
    </div>
);

const UserManual: React.FC<UserManualProps> = ({ setActiveStudio }) => {
    return (
        <div className="w-full h-full flex flex-col p-6 overflow-y-auto custom-scrollbar">
            <div className="bg-gradient-to-br from-slate-900/80 to-slate-900/40 rounded-3xl p-8 mb-8 border border-white/10 relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] flex-shrink-0">
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-10 transform -translate-x-1/2 translate-y-1/2"></div>

                <div className="flex items-center mb-6">
                    <Sparkles className="text-cyan-400 w-10 h-10 mr-4 animate-pulse" />
                    <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-sci-fi tracking-wider pb-2">
                        Sci-Fi Studio
                    </h1>
                </div>
                <p className="text-lg text-slate-300 max-w-3xl leading-relaxed">
                    환영합니다! 이 가이드는 강력한 AI 도구들을 최대한 활용할 수 있도록 돕습니다.
                    각 스튜디오는 최상급 AI 모델을 사용하여 당신의 상상력을 현실로 만들어줍니다.
                    직관적인 UI와 강력한 치트키 시스템을 통해 전문가 수준의 결과물을 지금 바로 생성해 보세요.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-10">
                <ManualSection
                    icon={<Image size={28} />}
                    title="Image Studio"
                    description="텍스트 프롬프트로 고품질 이미지를 생성합니다."
                    steps={[
                        "하단의 입력창에 원하는 이미지의 모습을 자세히 묘사하세요.",
                        "'Settings'에서 이미지 비율과 AI 모델(기본/프로)을 선택합니다.",
                        "'치트키'를 열어 원하는 예술적 스타일이나 카메라 구도를 클릭만으로 추가하세요.",
                        "'이미지 생성' 버튼을 클릭하여 환상적인 결과물을 얻으세요!"
                    ]}
                    onClick={() => setActiveStudio(Studio.Image)}
                />

                <ManualSection
                    icon={<Film size={28} />}
                    title="Video Studio"
                    description="이미지와 텍스트를 기반으로 동영상을 생성합니다."
                    steps={[
                        "동영상을 묘사하는 프롬프트를 입력하세요.",
                        "필요하다면 시작 프레임(Start Frame)이 될 이미지를 업로드하세요.",
                        "화면 비율(16:9 등)과 화질(720p/1080p)을 선택합니다.",
                        "치트키를 조합한 후 '비디오 생성'을 누르면 영상 렌더링이 시작됩니다."
                    ]}
                    onClick={() => setActiveStudio(Studio.Video)}
                />

                <ManualSection
                    icon={<FlaskConical size={28} />}
                    title="Prompt Lab"
                    description="아이디어를 구체화하고 AI와 대화하며 코딩이나 디자인을 기획합니다."
                    steps={[
                        "질문이나 작업 요청을 대화창에 입력하세요.",
                        "파일이나 코드가 필요하다면 좌측 '+' 버튼으로 첨부하세요.",
                        "이미지 생성 모드로 전환하여 대화 흐름 중에 직접 이미지를 뽑아낼 수도 있습니다.",
                        "과거 세션을 사이드바에서 언제든 다시 불러올 수 있습니다."
                    ]}
                    onClick={() => setActiveStudio(Studio.PromptLab)}
                />

                <ManualSection
                    icon={<Headphones size={28} />}
                    title="Audio Studio"
                    description="텍스트 스크립트를 고품질의 음성(다중 성우 지원)으로 변환합니다."
                    steps={[
                        "스크립트 입력창에 대사나 나레이션을 텍스트로 적으세요.",
                        "'Generate Audio' 버튼을 눌러 음성을 합성하세요.",
                        "생성된 음성은 내장 플레이어로 듣거나 다운로드할 수 있습니다.",
                        "스마트 모드를 통해 AI에게 대본 작성을 도맡길 수도 있습니다."
                    ]}
                    onClick={() => setActiveStudio(Studio.Audio)}
                />

                <ManualSection
                    icon={<Mic size={28} />}
                    title="Recording Studio"
                    description="내 목소리를 직접 녹음하고 파일로 저장합니다."
                    steps={[
                        "'Start Recording' 버튼을 누르면 즉시 마이크 녹음이 시작됩니다.",
                        "파형 애니메이션을 통해 소리가 정상적으로 입력되는지 확인하세요.",
                        "'Stop Recording'을 누르면 녹음 파일이 생성됩니다.",
                        "미리 듣기를 확인하고 'Download' 버튼으로 기기에 저장하세요."
                    ]}
                    onClick={() => setActiveStudio(Studio.Recording)}
                />

                <div className="glass-panel p-6 rounded-2xl border border-purple-500/20 bg-purple-900/10 flex flex-col items-center justify-center text-center">
                    <Zap className="text-purple-400 w-12 h-12 mb-4 animate-bounce" />
                    <h3 className="text-xl font-bold text-white font-sci-fi mb-2">Pro Tips</h3>
                    <p className="text-sm text-slate-300 mb-4">
                        각 스튜디오의 <strong>'치트키'</strong> 기능을 적극적으로 활용하세요! 당신의 아이디어를 전문가 수준의 프롬프트로 변환시켜줍니다.<br /><br />
                        이미지 스튜디오에서 생성한 이미지를 바로 비디오 스튜디오의 '시작 프레임'으로 활용하면 환상적인 연출이 가능합니다.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default UserManual;
