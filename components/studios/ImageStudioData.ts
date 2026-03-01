
import { CheatKeyCategoryData, ComboTip, CheatKey } from '../../types';

export const comboTips: ComboTip[] = [
    { id: 'real_survivor', title: '리얼 생존자 / Real Survivor', description: '산전수전 다 겪은 처절하고 강인한 생존자 (추천)', keys: ['char_ultimate_survivor', 'fashion_survivor_tank', 'detail_sweat_grime', 'art_raw_photo'] },
    { id: 'epic_fantasy', title: '에픽 판타지 / Epic Fantasy', description: '웅장하고 서사적인 판타지 장면', keys: ['genre_high_fantasy', 'detail_insanely_detailed', 'lighting_dramatic_rim_lighting', 'comp_extreme_long_shot'] },
    { id: 'cyberpunk_noir', title: '사이버펑크 느와르 / Cyberpunk Noir', description: '어둡고 비 오는 미래 도시의 뒷골목', keys: ['genre_cyberpunk', 'genre_noir_detective', 'weather_torrential_downpour', 'lighting_flickering_streetlights'] },
    { id: 'ghibli_anime', title: '지브리 애니메이션 / Ghibli Anime Style', description: '따뜻하고 몽환적인 애니메이션', keys: ['art_style_ghibli', 'lighting_golden_hour', 'weather_magical_pollen'] },
    { id: 'dramatic_portrait', title: '인물 클로즈업 / Dramatic Portrait', description: '감정이 살아있는 인물 중심의 샷', keys: ['comp_close_up_shot', 'lighting_dramatic_soft_lighting', 'texture_lifelike_skin_texture', 'expr_tearful'] },
    { id: 'lifelike_texture', title: '생동감 있는 질감 / Lifelike Texture', description: '피부, 털가죽 등 살아있는 듯한 질감', keys: ['detail_hyperrealistic', 'texture_lifelike_skin_texture', 'texture_detailed_pores', 'texture_hyperrealistic_fur_texture'] },
    { id: 'glamorous_fit', title: '글래머러스 핏 / Glamorous Fit', description: '옷을 입어도 드러나는 확실한 볼륨감', keys: ['body_bombshell', 'fashion_corset', 'detail_clothing_fit', 'fashion_sweetheart'] },
    { id: 'moody_rainy_day', title: '비 오는 날의 감성 / Rainy Mood', description: '창가에 앉아 비를 바라보는 센치한 분위기', keys: ['env_cozy_cafe', 'weather_drizzle', 'lighting_window_light', 'art_raw_photo'] },
];

export const cheatKeysData: CheatKeyCategoryData = {
    "Director's Style (감독 스타일)": [
        { id: 'director_wong_kar_wai', label: 'Wong Kar-wai', prompt: '[감독/스타일: in the moody, neon-soaked aesthetic of Wong Kar-wai], [카메라/구도: Shot on Arriflex 35BL camera with vintage Cooke Speed Panchro 75mm lens, Aspect Ratio 2.35:1, Cinemascope framing], [필름: Kodak Vision3 500T color negative film, heavy film grain, halation effect on neon lights], [효과: slight motion blur, step-printing effect, dreamy atmosphere], [조명: warm directional lighting on face, golden hour glow]', description: '왕가위 스타일 (16:9 추천)', aspectRatioGroup: '16:9' },
        { id: 'director_blomkamp', label: 'Neill Blomkamp', prompt: 'in the raw, documentary sci-fi style of Neill Blomkamp. --ar 16:9', description: '날것의 현실감, SF 다큐멘터리 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'director_villeneuve', label: 'Denis Villeneuve', prompt: 'in the atmospheric, texture-rich style of Denis Villeneuve. --ar 21:9', description: '압도적인 스케일, 분위기 미장센 (21:9)', aspectRatioGroup: '16:9' },
        { id: 'director_nolan', label: 'Christopher Nolan', prompt: 'in the grounded, epic-scale style of Christopher Nolan. --ar 16:9', description: '현실적이고 장대한 스케일 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'director_anderson', label: 'Wes Anderson', prompt: 'in the meticulously symmetrical, pastel-colored style of Wes Anderson. --ar 4:3', description: '완벽한 대칭, 파스텔 색감 (4:3)', aspectRatioGroup: '4:3' },
        { id: 'director_cuaron', label: 'Alfonso Cuarón', prompt: 'in the visceral, immersive long-take style of Alfonso Cuarón. --ar 16:9', description: '롱테이크, 현장감 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'director_chazelle', label: 'Damien Chazelle', prompt: 'in the energetic, rhythmic, vertical cinema style of Damien Chazelle. --ar 9:16', description: '음악적 리듬감, 역동적 (9:16)', aspectRatioGroup: '9:16' },
        { id: 'director_tarantino', label: 'Quentin Tarantino', prompt: 'in the stylish, retro-cool, anamorphic widescreen style of Quentin Tarantino. --ar 2.39:1', description: '레트로 감성, 스타일리시 (2.39:1)', aspectRatioGroup: '16:9' },
        { id: 'director_refn', label: 'Nicolas Winding Refn', prompt: 'in the neon-drenched, synthwave-noir style of Nicolas Winding Refn. --ar 2.39:1', description: '네온-누아르, 색채 대비 (2.39:1)', aspectRatioGroup: '16:9' },
        { id: 'director_deltoro', label: 'Guillermo del Toro', prompt: 'in the dark, gothic fairy-tale style of Guillermo del Toro. --ar 1.85:1', description: '다크 판타지, 고딕 (1.85:1)', aspectRatioGroup: '16:9' },
        { id: 'director_fincher', label: 'David Fincher', prompt: 'in the cold, desaturated, meticulously controlled style of David Fincher. --ar 2.39:1', description: '차갑고 어두운 스릴러 (2.39:1)', aspectRatioGroup: '16:9' },
        { id: 'director_linklater', label: 'Richard Linklater', prompt: 'in the naturalistic, conversational style of Richard Linklater, warm lighting, deep focus on dialogue scenes, realistic texture. --ar 16:9', description: '사실적인, 아늑한 카페 대화 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'director_coppola', label: 'Sofia Coppola', prompt: 'in the dreamy, ethereal style of Sofia Coppola, soft pastel colors, feminine gaze, natural lighting, melancholic atmosphere. --ar 16:9', description: '몽환적인, 섬세한 감성, 페미닌한, 우아한 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'director_gondry', label: 'Michel Gondry', prompt: 'in the whimsical, surreal handmade style of Michel Gondry, practical effects aesthetic, dreamlike, inventive composition. --ar 16:9', description: '기발한, 초현실적인, 꿈같은, 수제작 효과 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'director_spielberg', label: 'Steven Spielberg', prompt: 'in the grand cinematic style of Steven Spielberg, epic storytelling, dramatic backlighting (god rays), sense of wonder, sharp focus. --ar 16:9', description: '웅장한 서사, 클래식 블록버스터, 감동적인, 경이로운 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'director_hitchcock', label: 'Alfred Hitchcock', prompt: 'in the suspenseful style of Alfred Hitchcock, voyeuristic angles, dramatic shadows, psychological tension, classic technicolor or black and white. --ar 16:9', description: '서스펜스, 심리 스릴러, 긴장감 넘치는, 클래식 느와르 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'director_jenkins', label: 'Barry Jenkins', prompt: 'in the poetic, intimate character study style of Barry Jenkins, high contrast, vibrant colors, shallow depth of field, direct eye contact with camera, emotional intensity. --ar 9:16', description: '서정적인, 감성적인 초상, 깊이 있는 인물 시점 (9:16)', aspectRatioGroup: '9:16' },
        { id: 'director_ramsay', label: 'Lynne Ramsay', prompt: 'in the intense, psychological character-driven style of Lynne Ramsay, sensory details, tight framing, shallow focus, atmospheric tension. --ar 9:16', description: '심리적인, 강렬한 인물 시점, 불안정한 미장센 (9:16)', aspectRatioGroup: '9:16' },
    ],
    "Camera & Lens (카메라 & 렌즈)": [
        { id: 'lens_cooke_panchro', label: 'Cooke Speed Panchro', prompt: 'Shot on vintage Cooke Speed Panchro lenses, creamy bokeh, shallow depth of field', description: '낭만적이고 몽환적인 스타일' },
        { id: 'cam_sony_a7_iv', label: 'Sony a7 IV + Sigma 16-28mm', prompt: 'Shot on Sony a7 IV with Sigma 16-28mm F2.8 DG DN', description: '시원한 공간감 (9:16)', aspectRatioGroup: '9:16' },
        { id: 'cam_bmpcc_4k', label: 'BMPCC 4K + Panasonic 12-60mm', prompt: 'Shot on Blackmagic Pocket Cinema Camera 4K with Panasonic Leica 12-60mm f/2.8-4.0', description: '시네마틱한 색감 (9:16)', aspectRatioGroup: '9:16' },
        { id: 'cam_iphone_15_pro', label: 'iPhone 15 Pro', prompt: 'Shot on iPhone 15 Pro, cinematic mode', description: '자연스러운 시네마틱 모드 (9:16)', aspectRatioGroup: '9:16' },
        { id: 'cam_canon_c70', label: 'Canon C70 + Canon RF 24-70mm', prompt: 'Shot on Canon EOS C70 with Canon RF 24-70mm F2.8 L IS USM', description: '부드러운 피부 톤 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'cam_arri_alexa_lf', label: 'ARRI Alexa Mini LF + Atlas Orion', prompt: 'Shot on ARRI Alexa Mini LF with Atlas Orion Anamorphic lens', description: '영화 산업 표준, 압도적 영상미 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'cam_bmpcc_6k', label: 'BMPCC 6K Pro + Sigma 18-35mm', prompt: 'Shot on Blackmagic Pocket Cinema Camera 6K Pro with Sigma 18-35mm F1.8 Art', description: '영화적인 얕은 심도 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'cam_sony_fx3', label: 'Sony FX3 + G Master 50mm', prompt: 'Shot on Sony FX3 with Sony FE 50mm F1.2 GM lens', description: '인물 중심 감성 영상 (16:9)', aspectRatioGroup: '16:9' },
        { id: 'cam_panasonic_gh6', label: 'Panasonic GH6 + Sirui 35mm', prompt: 'Shot on Panasonic Lumix GH6 with Sirui 35mm T2.9 1.6x Anamorphic lens', description: '독특한 아나모픽 룩 (4:3)', aspectRatioGroup: '4:3' },
        { id: 'cam_red_komodo', label: 'RED Komodo 6K + Cooke Anamorphic', prompt: 'Shot on RED Komodo 6K with Cooke Anamorphic/i Full Frame Plus lens', description: '따뜻하고 부드러운 룩 (4:3)', aspectRatioGroup: '4:3' },
        { id: 'cam_bolex_16mm', label: 'Bolex 16mm Film Camera', prompt: 'Shot on Bolex 16mm film camera, vintage film look', description: '빈티지 16mm 필름 룩 (4:3)', aspectRatioGroup: '4:3' },
        { id: 'cam_hasselblad_x2d', label: 'Hasselblad X2D 100C', prompt: 'Shot on Hasselblad X2D 100C, medium format look', description: '중형 포맷의 압도적 해상력 (3:4)', aspectRatioGroup: '3:4' },
    ],
    "Artistic Style / Medium (예술 스타일 / 매체)": [
        { id: 'art_photorealistic', label: 'Photorealistic', prompt: 'photorealistic', description: '사진처럼 극도로 사실적인 스타일' },
        { id: 'art_raw_photo', label: 'RAW-style Photograph', prompt: 'RAW-style photograph', description: '정보량이 풍부한 원본 사진 스타일. 자연스럽고 후보정 전의 느낌을 줍니다.' },
        { id: 'art_oil_painting', label: 'Oil Painting', prompt: 'in the style of an oil painting', description: '유화 스타일' },
        { id: 'art_watercolor', label: 'Watercolor', prompt: 'in the style of a watercolor illustration', description: '수채화 일러스트 스타일' },
        { id: 'art_impressionism', label: 'Impressionism', prompt: 'in the style of Impressionism', description: '인상주의 화풍' },
        { id: 'art_surrealism', label: 'Surrealism', prompt: 'in the style of Surrealism', description: '초현실주의 화풍' },
        { id: 'art_baroque', label: 'Baroque', prompt: 'in the style of a Baroque painting', description: '바로크 회화 스타일' },
        { id: 'art_digital_painting', label: 'Digital Painting', prompt: 'in the style of a digital painting', description: '디지털 페인팅 스타일' },
        { id: 'art_concept_art', label: 'Concept Art', prompt: 'in the style of concept art', description: '컨셉 아트 스타일' },
        { id: 'art_matte_painting', label: 'Matte Painting', prompt: 'in the style of a matte painting', description: '매트 페인팅 스타일' },
        { id: 'art_splash_art', label: 'Splash Art', prompt: 'in the style of splash art', description: '스플래시 아트 스타일' },
        { id: 'art_graphic_novel', label: 'Graphic Novel', prompt: 'in the style of a graphic novel', description: '그래픽 노블 스타일' },
        { id: 'art_style_ghibli', label: 'Ghibli Style', prompt: 'in the style of Studio Ghibli, anime screencap', description: '스튜디오 지브리 애니메이션 스타일' },
        { id: 'art_deco', label: 'Art Deco', prompt: 'in the style of Art Deco', description: '아르데코 스타일' },
        { id: 'art_cel_shading', label: 'Cel Shading', prompt: 'cel shading style', description: '셀 셰이딩 스타일' },
        { id: 'art_polaroid', label: 'Vintage Polaroid', prompt: 'vintage Polaroid photo', description: '빈티지 폴라로이드 사진 스타일' },
        { id: 'art_daguerreotype', label: 'Daguerreotype', prompt: 'in the style of a Daguerreotype', description: '다게레오타입(은판 사진) 스타일' },
        { id: 'art_technicolor', label: 'Technicolor', prompt: 'in the style of a Technicolor film', description: '테크니컬러 필름 스타일' },
        { id: 'art_bleach_bypass', label: 'Bleach Bypass', prompt: 'bleach bypass effect', description: '블리치 바이패스 효과' },
        { id: 'art_analog_film', label: 'Analog Film', prompt: 'analog film photography, Kodak Portra 400, film grain, vintage look', description: '아날로그 필름 감성' },
        { id: 'art_3d_render', label: '3D Render', prompt: '3D render, Octane render, Unreal Engine 5, ray tracing, physically based rendering', description: '고퀄리티 3D 렌더링' },
        { id: 'art_anime', label: 'Anime / Manga', prompt: 'anime style, cel shaded, vibrant colors, detailed lines', description: '일본 애니메이션 스타일' },
        { id: 'art_sketch', label: 'Pencil Sketch', prompt: 'pencil sketch, charcoal drawing, rough lines, artistic', description: '연필 스케치' },
    ],
    "만화/애니메이션 스타일 (Manga/Animation Style)": [
        { id: 'manga_classic_anime', label: 'Classic Anime Style', prompt: 'anime-style illustration', description: '전통적인 일본 애니 기본 스타일 (클린 라인, 채색 뚜렷)' },
        { id: 'manga_style', label: 'Manga Style', prompt: 'manga-style, Japanese manga aesthetic', description: '흑백선 강조, 먹선・톤・배경 간결' },
        { id: 'manga_shonen', label: 'Shonen Manga Style', prompt: 'shonen manga style, dynamic action composition', description: '<드래곤볼>, <원피스>류 — 액션 중심, 과장된 표정과 구도' },
        { id: 'manga_seinen', label: 'Seinen Manga Style', prompt: 'seinen manga style, cinematic shadows, detailed ink', description: '<베르세르크>, <바가본드>처럼 성인향 무협, 사실적 명암' },
        { id: 'manga_samurai', label: 'Samurai Anime Style', prompt: 'samurai anime style, Edo period setting', description: '일본 무사, 검객 중심 — 동양풍 복식, 잔잔한 붓질 질감' },
        { id: 'manga_ghibli', label: 'Ghibli Style', prompt: 'Studio Ghibli style', description: '자연스럽고 따뜻한 색감, 감성적 풍경 강조' },
        { id: 'manga_shinkai', label: 'Makoto Shinkai Style', prompt: 'Makoto Shinkai cinematic anime style', description: '섬세한 조명・광선・색그라데이션, 감성적 하늘빛 표현' },
        { id: 'manga_ufotable', label: 'Ufotable / Demon Slayer Style', prompt: 'Ufotable anime style, dynamic lighting, glowing outlines', description: '강한 명암, 불꽃・에너지 표현 뛰어남' },
        { id: 'manga_vagabond', label: 'Vagabond Ink Style', prompt: 'Vagabond manga ink style, sumi-e brush texture', description: '무협풍 먹선・붓터치, 사실적 근육・얼굴 묘사' },
        { id: 'animation_disney_pixar', label: 'Disney/Pixar 3D', prompt: 'Disney Pixar style, 3D character, big eyes, cute, soft lighting, subsurface scattering', description: '디즈니, 픽사 스타일' },
        { id: 'animation_simpsons', label: 'Simpsons', prompt: 'The Simpsons style, yellow skin, bulging eyes, matt groening style', description: '심슨 스타일' },
        { id: 'style_kyoto_ani', label: 'Kyoto Animation', prompt: 'Kyoto Animation style, Violet Evergarden, intricate details, emotional eyes, soft lighting, high quality anime', description: '교토 애니메이션 (바이올렛 에버가든) 스타일' },
        { id: 'style_90s_anime', label: '90s Retro Anime', prompt: '90s anime style, Cowboy Bebop, cel animation, retro aesthetic, low resolution feel, VHS glitch', description: '90년대 레트로 애니메이션 (카우보이 비밥 등)' },
        { id: 'style_cyberpunk_anime', label: 'Cyberpunk Edgerunners', prompt: 'Cyberpunk Edgerunners style, Trigger Studio, neon colors, exaggerated action, chromatic aberration', description: '사이버펑크 엣지러너 스타일' },
        { id: 'style_jujutsu', label: 'MAPPA (Jujutsu Kaisen)', prompt: 'MAPPA style, Jujutsu Kaisen, dynamic action, dark fantasy, high contrast, sharp lines', description: '주술회전 (MAPPA) 스타일' },
        { id: 'style_demon_slayer', label: 'Ufotable (Demon Slayer)', prompt: 'Ufotable style, Demon Slayer, dynamic camera angles, particle effects, vibrant contrast', description: '귀멸의 칼날 (Ufotable) 스타일' },
        { id: 'style_ghibli_food', label: 'Ghibli Food', prompt: 'Studio Ghibli food, delicious looking, steaming, glossy texture, high detail food anime', description: '지브리 스타일 음식' },
    ],
    "카툰 / 웹툰 / 그래픽노블 스타일 (Cartoon / Webtoon / Graphic Novel Style)": [
        { id: 'game_arcane', label: 'Arcane LoL Style', prompt: 'Arcane style, League of Legends, painterly textures, oil painting style 3D, dramatic lighting', description: '리그오브 레전드 스타일' },
        { id: 'webtoon_romance', label: 'Romance Webtoon Style', prompt: 'Korean romance webtoon style, shoujo, sparkling eyes, handsome, beautiful, soft pastel colors', description: '한국 로맨스 웹툰 스타일' },
        { id: 'webtoon_action', label: 'Action Webtoon Style', prompt: 'Korean action webtoon style, Solo Leveling, dynamic lines, intense aura, sharp details', description: '한국 학원물 웹툰 스타일' },
        { id: 'movie_marvel', label: 'Into the Spider-Verse', prompt: 'Into the Spider-Verse style, halftone patterns, comic book aesthetic, chromatic aberration, graffiti style', description: '마블 스파이더맨 스타일' },
        { id: 'movie_marvel_dc', label: 'DC/Marvel', prompt: 'Marvel comic book style, bold ink lines, dynamic shading, superhero aesthetic', description: '마블 유니버스 스타일' },
        { id: 'cartoon_style', label: 'Cartoon Style', prompt: 'cartoon-style illustration', description: '단순화된 윤곽, 밝은 색조, 코믹한 느낌' },
        { id: 'cartoon_3d', label: '3D Cartoon Style', prompt: '3D cartoon style, Pixar-inspired CGI look', description: '픽사풍 입체감・빛 반사・표정 중심' },
        { id: 'cartoon_comicbook', label: 'Comic Book Style', prompt: 'comic book style, halftone shading', description: '서양 그래픽노블풍, 점묘・잉크톤 강조' },
        { id: 'cartoon_cel_shaded', label: 'Cel-Shaded Anime Style', prompt: 'cel-shaded anime style, toon shading', description: '게임・애니 렌더풍 (밝은 경계선, 음영 또렷)' },
        { id: 'cartoon_stylized', label: 'Stylized Illustration', prompt: 'stylized anime illustration, exaggerated proportions', description: '과장된 비율, 하이라이트・윤곽 강조' },
        { id: 'style_adventure_time', label: 'Adventure Time', prompt: 'Adventure Time style, flat colors, thin lines, noodle limbs, simple cute', description: '어드벤처 타임 스타일' },
        { id: 'style_simpsons', label: 'The Simpsons', prompt: 'The Simpsons style, yellow skin, bulging eyes, matt groening style', description: '심슨 가족 스타일' },
        { id: 'style_disney_3d', label: 'Disney/Pixar 3D', prompt: 'Disney Pixar style, 3D character, big eyes, cute, soft lighting, subsurface scattering', description: '디즈니/픽사 3D 애니메이션' },
        { id: 'style_arcane', label: 'Arcane (LoL)', prompt: 'Arcane style, League of Legends, painterly textures, oil painting style 3D, dramatic lighting', description: '아케인 (리그 오브 레전드) 스타일' },
        { id: 'style_spiderverse', label: 'Into the Spider-Verse', prompt: 'Into the Spider-Verse style, halftone patterns, comic book aesthetic, chromatic aberration, graffiti style', description: '스파이더맨 뉴 유니버스 스타일' },
        { id: 'style_webtoon_romance', label: 'Korean Romance Webtoon', prompt: 'Korean romance webtoon style, shoujo, sparkling eyes, handsome, beautiful, soft pastel colors', description: '로맨스 판타지 웹툰 스타일' },
        { id: 'style_webtoon_action', label: 'Korean Action Webtoon', prompt: 'Korean action webtoon style, Solo Leveling, dynamic lines, intense aura, sharp details', description: '나혼렙 등 액션 웹툰 스타일' },
        { id: 'style_marvel_comic', label: 'Marvel/DC Comic', prompt: 'Marvel comic book style, bold ink lines, dynamic shading, superhero aesthetic', description: '마블/DC 미국 코믹스 스타일' },
    ],
    "플래시 스타일 (Flash Style)": [
        { id: 'flash_2000s_style', label: '2000s Flash Animation', prompt: '2000s Flash animation style', description: '2000s Flash animation style' },
        { id: 'flash_early_web', label: 'Early Web Animation', prompt: 'early 2000s web animation', description: 'early 2000s web animation' },
        { id: 'flash_newgrounds', label: 'Newgrounds Style', prompt: 'Newgrounds style', description: 'Newgrounds style' },
        { id: 'flash_adobe', label: 'Adobe Flash Style', prompt: 'Adobe Flash style', description: 'Adobe Flash style' },
        { id: 'flash_vector', label: 'Vector Art', prompt: 'Vector art', description: 'Vector art' },
        { id: 'flash_cel', label: 'Cel Animation', prompt: 'cel animation', description: 'cel animation' },
        { id: 'flash_digital', label: 'Digital Art', prompt: 'digital art', description: 'digital art' },
        { id: 'flash_outlines', label: 'Bold Outlines', prompt: 'bold outlines', description: 'bold outlines' },
        { id: 'flash_colors', label: 'Flat Colors', prompt: 'flat colors', description: 'flat colors' },
        { id: 'flash_shading', label: 'Simple Shading', prompt: 'simple shading', description: 'simple shading' },
        { id: 'flash_internet_aesthetic', label: 'Early Internet Aesthetic', prompt: 'Early internet aesthetic', description: 'Early internet aesthetic' },
        { id: 'flash_low_res', label: 'Low Resolution', prompt: 'low resolution', description: 'low resolution' },
        { id: 'flash_pixelated', label: 'Slightly Pixelated', prompt: 'slightly pixelated', description: 'slightly pixelated' },
        { id: 'flash_retro_web', label: 'Retro Web Design', prompt: 'retro web design', description: 'retro web design' },
        { id: 'flash_bw', label: 'B&W Simple BG', prompt: 'black and white on a simple background', description: 'black and white on a simple background' },
        { id: 'flash_char_design', label: 'Simple Character', prompt: 'Simple character design', description: 'Simple character design' },
        { id: 'flash_expression', label: 'Exaggerated Expression', prompt: 'exaggerated expression', description: 'exaggerated expression' },
        { id: 'flash_comedic', label: 'Comedic', prompt: 'comedic', description: 'comedic' },
        { id: 'flash_goofy', label: 'Goofy', prompt: 'goofy', description: 'goofy' },
        { id: 'style_flash_2000s', label: '2000s Flash Animation', prompt: '2000s Flash animation style, vector art, bold outlines, flat colors, simple character design, Newgrounds style', description: '2000년대 플래시 애니메이션 (뉴그라운즈 감성)' },
        { id: 'style_stickman', label: 'Stickman Action', prompt: 'stickman figure, Xiao Xiao style, fluid animation feel, simple black lines on white background', description: '졸라맨 액션 (샤오샤오 스타일)' },
        { id: 'style_happy_tree', label: 'Cute Vector (Happy Tree)', prompt: 'Happy Tree Friends style, cute vector animals, flat colors, thick outlines', description: '귀여운 벡터 동물 (해피 트리 프렌즈 스타일)' },
    ],
    "Genre / Theme (장르 / 테마)": [
        { id: 'genre_cyberpunk', label: 'Cyberpunk', prompt: 'cyberpunk, futuristic city, neon lights, high tech low life, cybernetics', description: '사이버펑크' },
        { id: 'genre_steampunk', label: 'Steampunk', prompt: 'steampunk, gears, brass, steam power, victorian era technology', description: '스팀펑크' },
        { id: 'genre_post_apoc', label: 'Post-Apocalyptic', prompt: 'post-apocalyptic, ruins, survival, overgrown, destroyed city', description: '포스트 아포칼립스' },
        { id: 'genre_high_fantasy', label: 'High Fantasy', prompt: 'high fantasy, magic, dragons, elves, medieval castles', description: '하이 판타지' },
        { id: 'genre_dark_fantasy', label: 'Dark Fantasy', prompt: 'dark fantasy, grim, gothic, monsters, eerie atmosphere', description: '다크 판타지' },
        { id: 'genre_sci_fi', label: 'Sci-Fi', prompt: 'science fiction, space, aliens, advanced technology, spaceships', description: 'SF (공상과학)' },
        { id: 'genre_horror', label: 'Horror', prompt: 'horror, scary, creepy, dark, ominous, ghosts', description: '호러' },
        { id: 'genre_noir', label: 'Noir', prompt: 'noir, black and white, high contrast, detective, rain, shadows', description: '느와르' },
        { id: 'genre_space_opera', label: 'Space Opera', prompt: 'space opera, intergalactic war, futuristic soldiers, alien planets', description: '스페이스 오페라' },
        { id: 'genre_gothic_romance', label: 'Gothic Romance', prompt: 'gothic romance, victorian era, dark moody atmosphere, elegant vampires', description: '고딕 로맨스' },
        { id: 'genre_lovecraftian', label: 'Lovecraftian Horror', prompt: 'lovecraftian horror, cosmic horror, tentacles, madness, ancient gods', description: '러브크래프트 호러' },
        { id: 'genre_dieselpunk', label: 'Dieselpunk', prompt: 'dieselpunk, 1940s aesthetics, industrial machinery, war, pollution', description: '디젤펑크' },
        { id: 'genre_biopunk', label: 'Biopunk', prompt: 'biopunk, genetic engineering, organic technology, mutations, fleshy textures', description: '바이오펑크' },
        { id: 'genre_solarpunk', label: 'Solarpunk', prompt: 'solarpunk, sustainable future, nature and technology harmony, bright colors, green city', description: '솔라펑크' },
        { id: 'genre_arcanepunk', label: 'Arcanepunk', prompt: 'arcanepunk, magic combined with technology, floating crystals, magical machinery', description: '아케인펑크' },
        { id: 'genre_cosmic_horror', label: 'Cosmic Horror', prompt: 'cosmic horror, vast universe, insignificance of humans, unknowable entities', description: '코스믹 호러' },
    ],
    "Character Type (인물 유형)": [
        // Modern & Professional
        { id: 'char_kpop_idol', label: 'K-Pop Idol (아이돌)', prompt: 'a trendy K-Pop idol with colorful dyed hair, flawless makeup, stage outfit, charismatic expression', description: '화려한 염색 머리의 트렌디한 K-Pop 아이돌' },
        { id: 'char_ceo_chaebol', label: 'Chaebol / CEO (재벌/CEO)', prompt: 'a charismatic young CEO wearing a perfectly tailored high-end suit, sleek hairstyle, sharp intelligent gaze, modern office penthouse background', description: '차가운 도시의 재벌 3세, 지적인 카리스마' },
        { id: 'char_special_forces', label: 'Special Forces (특수부대)', prompt: 'an elite special forces operator wearing full tactical gear, balaclava, night vision goggles, holding a suppressed rifle, intense atmosphere', description: '완전 무장한 최정예 특수부대원' },
        { id: 'char_hacker', label: 'Genius Hacker (천재 해커)', prompt: 'a genius hacker wearing a hoodie, face illuminated by multiple computer screens, intense focus, cyberpunk atmosphere', description: '후드를 쓴 천재 해커, 다중 모니터' },
        { id: 'char_detective', label: 'Noir Detective (탐정)', prompt: 'a gritty noir detective wearing a trench coat and fedora, smoking a cigarette, rain-soaked city background, moody lighting', description: '비 내리는 도시의 고독한 느와르 탐정' },
        { id: 'char_doctor', label: 'Surgeon / Doctor (의사)', prompt: 'a professional surgeon in blue scrubs, mask pulled down, exhausted but determined expression, hospital background', description: '수술복을 입은 전문의' },

        // Fantasy & Historical
        { id: 'char_high_elf', label: 'High Elf (하이 엘프)', prompt: 'an ethereal High Elf with long silver hair, pointed ears, wearing ornate robes glowing with magic, elegant and wise', description: '신비롭고 우아한 하이 엘프' },
        { id: 'char_dark_sorceress', label: 'Dark Sorceress (마녀)', prompt: 'a dark sorceress wearing black velvet robes, holding a glowing orb, surrounded by dark mist, mysterious and dangerous', description: '어둠의 마법사, 흑마법' },
        { id: 'char_paladin', label: 'Holy Knight / Paladin (성기사)', prompt: 'a holy knight wearing shining silver plate armor with gold trim, holding a glowing sword, heroic stance', description: '빛나는 갑옷을 입은 성기사' },
        { id: 'char_viking', label: 'Viking Warrior (바이킹)', prompt: 'a fierce Viking warrior with war paint, fur cloak, holding a battle axe, rugged beard, snowy background', description: '거친 바이킹 전사' },
        { id: 'char_samurai', label: 'Ronin Samurai (사무라이)', prompt: 'a wandering Ronin Samurai with a scarred face, wearing traditional kimono, hand on katana hilt, falling cherry blossoms', description: '흉터가 있는 떠돌이 무사' },

        // Sci-Fi & Dystopian
        { id: 'char_ultimate_survivor', label: 'The Survivor (생존자)', prompt: 'a hardened female survivor, athletic build, intense survival instinct, gritty realism, dirty face, holding improvised weapon', description: '산전수전 다 겪은 강인한 생존자' },
        { id: 'char_cyborg', label: 'Cyborg / Android (사이보그)', prompt: 'a sleek cyborg with visible mechanical parts, glowing optic sensors, synthetic skin, futuristic city background', description: '기계와 인간이 결합된 사이보그' },
        { id: 'char_space_marine', label: 'Space Marine (우주 해병)', prompt: 'a heavy sci-fi space marine wearing bulky power armor, holding a heavy plasma cannon, battle-scarred', description: '강화복을 입은 미래 우주 해병' },
        { id: 'char_pilot', label: 'Ace Pilot (파일럿)', prompt: 'a maverick fighter pilot wearing a flight suit, holding a helmet, aviator sunglasses, confident smirk, jet fighter background', description: '자신감 넘치는 에이스 파일럿' },

        // Cinematic Archetypes
        { id: 'char_femme_fatale', label: 'Femme Fatale (팜므파탈)', prompt: 'a mysterious femme fatale wearing a silk evening gown, holding a glass of wine, seductive and dangerous gaze', description: '위험하고 매혹적인 여성' },
        { id: 'char_villain', label: 'Charismatic Villain (빌런)', prompt: 'a charismatic antagonist wearing a sharp suit, evil smirk, aura of power and dominance, dramatic lighting', description: '매력적이고 압도적인 악당' },
        { id: 'char_wise_elder', label: 'Wise Elder (현자)', prompt: 'a wise old elder with a long white beard, deep wrinkles, kind eyes, wearing simple robes, storytelling atmosphere', description: '지혜로운 노인/현자' },
        { id: 'char_cute_mascot', label: 'Cute Mascot (마스코트)', prompt: 'a cute anthropomorphic mascot character, big eyes, fluffy texture, friendly pose, Pixar style', description: '귀여운 마스코트 캐릭터 (픽사 스타일)' },
    ],
    "Body Type & Appearance (체형 & 외형)": [
        { id: 'body_slim_glamour', label: 'Slim Glamour (슬림 글래머)', prompt: 'hourglass figure, slim waist, feminine curves, toned physique, glamorous fit, elegant silhouette', description: '검열을 피하면서도 볼륨감과 날씬함을 동시에 잡는 황금 밸런스 (강력 추천)' },
        { id: 'body_bombshell', label: 'Bombshell / Pin-up', prompt: 'bombshell figure, pin-up style physique, buxom, heavy chest, deep curves, hourglass ratio', description: '50년대 핀업걸 스타일의 과장되고 매혹적인 곡선미 (주의: 체격이 커질 수 있음)' },
        { id: 'body_voluptuous', label: 'Voluptuous / Glamorous', prompt: 'voluptuous figure, full-figured, ample curves, heavy chest, glamorous physique', description: '풍만하고 볼륨감 있는 글래머러스한 체형, 상체 볼륨 강조' },
        { id: 'body_hourglass', label: 'Hourglass Figure', prompt: 'hourglass figure, curvaceous physique, feminine silhouette, wide hips', description: '균형 잡힌 굴곡이 있는 모래시계형 체형, 넓은 골반' },
        { id: 'body_athletic_f', label: 'Athletic / Toned (F)', prompt: 'athletic physique, toned muscles, fit body, abs, healthy look', description: '운동으로 다져진 탄탄하고 건강한 몸매' },
        { id: 'body_slender', label: 'Slender / Slim', prompt: 'slender build, slim figure, delicate frame, elegant posture', description: '가냘프고 슬림한 체형, 우아한 라인' },
        { id: 'body_model', label: 'Tall / Model', prompt: 'tall and statuesque, model-like proportions, long legs', description: '키가 크고 비율이 좋은 모델 같은 체형' },
        { id: 'body_petite', label: 'Petite', prompt: 'petite frame, small stature, cute proportions', description: '아담하고 작은 체구, 귀여운 비율' },
        { id: 'body_muscular', label: 'Muscular / Ripped', prompt: 'heavily muscular, ripped physique, broad shoulders, vascularity, bodybuilder', description: '근육질의 강인한 체형, 넓은 어깨' },
        { id: 'body_lean', label: 'Lean / Lanky', prompt: 'lean build, lanky, sharp features, skinny', description: '군살 없이 마른 체형, 날카로운 인상' },
        { id: 'body_stocky', label: 'Stocky / Heavy', prompt: 'stocky build, heavy set, thick neck, strongman physique', description: '다부지고 묵직한 체형' },
        { id: 'body_chiseled', label: 'Chiseled Face', prompt: 'chiseled jawline, high cheekbones, handsome features', description: '조각 같은 턱선과 얼굴 윤곽' },
    ],
    "Hairstyle (헤어스타일)": [
        // Female & Trendy
        { id: 'hair_hippie_perm', label: 'Hippie Perm (히피펌)', prompt: 'hippie perm hairstyle, messy tight curls from roots to ends, bohemian vibe, voluminous frizzy texture', description: '뿌리부터 자잘한 컬이 들어간 보헤미안 스타일 히피펌' },
        { id: 'hair_hime_cut', label: 'Hime Cut (히메컷)', prompt: 'hime cut hairstyle, straight long hair with cheek-length blunt side bangs, Japanese stylish cut', description: '옆머리를 턱선에 맞춰 일자로 자른 트렌디한 히메컷' },
        { id: 'hair_build_perm', label: 'S-Curl / Build Perm (S컬/빌드펌)', prompt: 'build perm hairstyle, medium length hair with soft C-curls and S-curls, feminine volume, natural waves', description: '자연스러운 S컬과 C컬이 섞인 여성스러운 빌드펌' },
        { id: 'hair_messy_bun', label: 'Messy Bun (똥머리)', prompt: 'messy bun with loose strands framing the face, practical updo, effortless look', description: '자연스럽게 묶어 올린 번 헤어' },
        { id: 'hair_wavy_bob', label: 'Wavy Bob (단발 펌)', prompt: 'short wavy bob cut, textured waves, chic and modern', description: '웨이브가 들어간 세련된 단발' },
        { id: 'hair_ponytail', label: 'High Ponytail (포니테일)', prompt: 'high sleek ponytail, pulled back tight, energetic look', description: '높게 묶은 활동적인 포니테일' },
        { id: 'hair_wolf_cut', label: 'Wolf Cut (울프컷)', prompt: 'wolf cut hairstyle, shaggy layers, textured fringe, trendy mullet style', description: '거친 레이어드가 돋보이는 트렌디한 울프컷' },

        // Male & Trendy
        { id: 'hair_dandy_cut', label: 'Dandy Cut (댄디컷)', prompt: 'dandy cut, soft textured bangs covering forehead, clean and neat K-pop boy style, voluminous top', description: '앞머리를 차분하게 내린 깔끔하고 훈훈한 댄디컷' },
        { id: 'hair_leaf_cut', label: 'Leaf Cut (리프컷)', prompt: 'leaf cut hairstyle, semi-long hair parted in center, flowing bangs looking like a leaf, trendy actor style', description: '앞머리가 나뭇잎처럼 흐르는 세련된 세미 장발' },
        { id: 'hair_two_block', label: 'Two-Block Cut (투블럭)', prompt: 'two-block undercut, shaved sides with longer top, sharp contrast, modern styling', description: '옆머리는 짧고 윗머리는 긴 깔끔한 투블럭' },
        { id: 'hair_shadow_perm', label: 'Shadow Perm (쉐도우펌)', prompt: 'shadow perm, soft S-curl waves on top, voluminous texture, messy but stylish', description: '윗머리에 굵은 S컬 웨이브를 넣은 쉐도우펌' },
        { id: 'hair_man_long', label: 'Long Grunge / Jesus Hair (장발)', prompt: 'long flowing hair for men, shoulder length, grunge aesthetic, rugged masculine look, slightly messy', description: '어깨까지 오는 남성 장발, 거친 예수머리/그런지 스타일' },

        // Classic & Retro (Requested)
        { id: 'hair_bowl_cut', label: 'Bowl Cut (귀두컷/바가지)', prompt: 'bowl cut, mushroom hair, straight bangs cut evenly around, retro 90s aesthetic, innocent or goofy look', description: '바가지 머리, 레트로한 감성의 귀두컷' },
        { id: 'hair_high_tight', label: 'High & Tight / Sang-go (상고머리)', prompt: 'classic barber high and tight fade, sharp clean neckline, short cropped top, disciplined military or retro barber look', description: '뒷머리를 높게 쳐올린 클래식한 상고머리/페이드 컷' },
        { id: 'hair_regent', label: 'Regent / Pompadour (포마드)', prompt: 'classic pompadour, regent cut, slicked back hair with volume, gentleman look, forehead exposed', description: '이마를 드러내고 넘긴 클래식한 포마드/리젠트 스타일' },

        // Special Effects
        { id: 'hair_wet', label: 'Wet Hair (젖은 머리)', prompt: 'wet hair look, sweat-drenched strands, slick texture, post-rain or shower look', description: '비나 땀에 젖어 섹시한 텍스처' },
        { id: 'hair_windblown', label: 'Windblown (바람머리)', prompt: 'windblown hair, hair flowing dynamically in the wind, motion effect', description: '바람에 흩날리는 역동적인 연출' },
        { id: 'hair_dye', label: 'Colorful Dye (염색)', prompt: 'colorful dyed hair, vibrant neon highlights, unique hair color', description: '화려하고 독특한 염색 헤어' },
    ],
    "Fashion & Costume (패션 & 의상)": [
        { id: 'fashion_survivor_tank', label: 'Survivor Tank Top', prompt: 'wearing a dirty sweat-stained tank top, worn cargo shorts, leather belt with gun holster, combat boots, realistic texture', description: '땀과 흙으로 얼룩진 민소매와 반바지, 홀스터 (생존자 정석)' },
        { id: 'fashion_tactical_civilian', label: 'Civilian Tactical', prompt: 'wearing torn jeans, dirty t-shirt, tactical vest, fingerless gloves, drop-leg holster', description: '청바지/티셔츠에 전술 조끼와 홀스터를 착용한 현실적 생존 룩' },
        { id: 'fashion_distressed_basics', label: 'Distressed Basics', prompt: 'wearing heavily distressed clothes, holes in t-shirt, mud stains, worn-out denim', description: '구멍 나고 진흙 묻은 낡은 기본 의류' },
        { id: 'footwear_heavy_boots', label: 'Heavy Combat Boots (전신 유도)', prompt: 'wearing heavy combat boots, visible shoes, full body view', description: '투박한 군화를 묘사하여 자연스럽게 전신 샷을 유도' },
        { id: 'footwear_tactical_boots', label: 'Tactical Boots (전신 유도)', prompt: 'wearing black tactical boots, visible footwear', description: '날렵한 전술 부츠 착용' },
        { id: 'footwear_thigh_high', label: 'Thigh-High Boots (전신 유도)', prompt: 'wearing leather thigh-high boots, showing full legs', description: '허벅지까지 오는 롱부츠' },
        { id: 'footwear_worn_sneakers', label: 'Worn Sneakers (전신 유도)', prompt: 'wearing worn-out converse sneakers, visible shoes', description: '낡은 스니커즈' },
        { id: 'fashion_corset', label: 'Structured Corset / Bustier', prompt: 'wearing a structured corset bustier, push-up effect, cinched waist, accentuated bust', description: '라인을 잡아주는 코르셋/뷔스티에, 볼륨 업 효과' },
        { id: 'fashion_sweetheart', label: 'Sweetheart Neckline', prompt: 'sweetheart neckline, fitted bodice, emphasizing upper body form', description: '가슴 라인을 하트 모양으로 감싸는 넥라인' },
        { id: 'fashion_form_fitting', label: 'Form-fitting / Tight', prompt: 'form-fitting outfit, skin-tight clothes, clinging to body, accentuated curves', description: '몸매가 드러나는 타이트한 핏' },
        { id: 'fashion_plunging_neckline', label: 'Plunging Neckline', prompt: 'plunging V-neckline, deep neckline, revealing decolletage', description: '깊게 파인 넥라인' },
        { id: 'fashion_off_shoulder', label: 'Off-Shoulder', prompt: 'off-shoulder top, exposed collarbones and shoulders', description: '어깨와 쇄골이 드러나는 오프숄더' },
        { id: 'fashion_ribbed_knit', label: 'Ribbed Knit Sweater', prompt: 'wearing a tight ribbed knit sweater, fabric stretching', description: '굴곡을 따라 늘어나는 골지 니트 소재' },
        { id: 'fashion_latex', label: 'Shiny Latex / Spandex', prompt: 'wearing shiny latex bodysuit, reflective fabric, vacuum fit', description: '반짝이는 라텍스/스판덱스, 진공 핏' },
        { id: 'fashion_techwear', label: 'Futuristic Techwear', prompt: 'wearing futuristic techwear with straps and buckles', description: '스트랩과 버클이 달린 미래지향적 테크웨어' },
        { id: 'fashion_plate_armor', label: 'Ornate Plate Armor', prompt: 'wearing intricate gold-filigreed plate armor', description: '정교한 금세공이 들어간 플레이트 아머' },
        { id: 'fashion_streetwear', label: 'Hypebeast Streetwear', prompt: 'wearing oversized hypebeast streetwear and sneakers', description: '오버사이즈 하이프비스트 스트릿웨어와 스니커즈' },
        { id: 'fashion_victorian', label: 'Victorian Gothic', prompt: 'wearing an elegant Victorian gothic gown with lace', description: '레이스가 달린 우아한 빅토리안 고딕 드레스' },
    ],
    "Subject Details / Material (피사체 디테일 / 재질)": [
        { id: 'detail_sweat_grime', label: 'Heavy Sweat & Grime', prompt: 'heavy sweat dripping, skin covered in grime and mud, wet hair, oily skin texture', description: '흐르는 땀, 진흙, 젖은 머리' },
        { id: 'detail_muddy_skin', label: 'Muddy / Dirty Skin', prompt: 'mud-caked skin, dirty face, realistic survival accumulation', description: '진흙이 묻어 굳은 피부, 더러워진 얼굴' },
        { id: 'detail_scars_bruises', label: 'Scars & Bruises', prompt: 'realistic scars, fresh cuts, bruises on skin, battle damage', description: '현실적인 흉터, 베인 상처, 멍' },
        { id: 'detail_clothing_fit', label: 'Tight Fit / Tension', prompt: 'clothing straining against curves, tight fit, fabric tension', description: '옷이 몸매에 꽉 끼어 생기는 주름과 핏' },
        { id: 'detail_clothing_physics', label: 'Fabric Physics', prompt: 'detailed clothing physics, fabric draping naturally', description: '옷감의 자연스러운 물리적 움직임' },
        { id: 'material_chrome', label: 'Polished Chrome', prompt: 'made of polished chrome', description: '광택 있는 크롬' },
        { id: 'material_brass', label: 'Brushed Brass', prompt: 'made of brushed brass', description: '결이 살아있는 황동' },
        { id: 'material_rusted_iron', label: 'Rusted Iron', prompt: 'made of rusted corrugated iron', description: '녹슨 양철' },
        { id: 'material_iridescent', label: 'Iridescent Metal', prompt: 'made of iridescent metal', description: '이리데센트 금속' },
        { id: 'material_damascus', label: 'Damascus Steel', prompt: 'made of Damascus steel pattern', description: '다마스쿠스 강철 패턴' },
        { id: 'material_velvet', label: 'Torn Velvet', prompt: 'torn and frayed velvet', description: '찢어진 벨벳' },
        { id: 'material_leather', label: 'Weathered Leather', prompt: 'heavy weathered leather', description: '오래된 가죽' },
        { id: 'material_silk', label: 'Flowing Silk', prompt: 'delicate flowing silk', description: '부드럽게 흩날리는 실크' },
        { id: 'material_translucent_skin', label: 'Translucent Skin', prompt: 'translucent skin', description: '반투명한 피부' },
    ],
    "Multi-Character & Crowd (다중 인물 & 군중)": [
        { id: 'multi_squad_backup', label: 'Squad Backup (Behind)', prompt: 'flanked by two armed squad members standing in the background, tactical team formation, depth of field', description: '주인공 뒤에 무장한 팀원 2명이 서 있는 구도 (호위)' },
        { id: 'multi_triangular', label: 'Triangular Formation', prompt: 'triangular composition, main character in front center, two support characters behind left and right', description: '앞에 주인공, 뒤에 2명으로 이루어진 삼각형 구도' },
        { id: 'multi_distinct', label: 'Distinct Characters', prompt: 'distinct characters, no clones, unique individual features for every person, variation in faces and clothing', description: '얼굴 복제 방지, 각 인물의 개성 분리' },
        { id: 'multi_contrast_duo', label: 'Contrasting Duo', prompt: 'two characters with contrasting styles, visual juxtaposition, opposing aesthetics (e.g. formal vs casual)', description: '서로 정반대 스타일의 두 인물 배치' },
        { id: 'multi_squad', label: 'Team Squad', prompt: 'group of distinct characters, team squad, diverse outfits within same theme, avengers style group shot', description: '어벤져스처럼 각기 다른 복장의 팀원 구도' },
        { id: 'multi_crowd_detail', label: 'Crowd Details', prompt: 'bustling crowd in background, detailed background characters, diverse crowd, sharp focus on background faces', description: '배경 군중 디테일 묘사' },
        { id: 'multi_interaction', label: 'Dynamic Interaction', prompt: 'characters interacting with each other, talking, fighting, embracing, dynamic relationship', description: '인물 간의 상호작용' },
    ],
    "Environment / Background (환경 / 배경)": [
        { id: 'env_cozy_cafe', label: 'Cozy Vintage Cafe (아늑한 카페)', prompt: 'cozy vintage cafe interior, warm lighting, wooden furniture, steaming coffee, view of rainy street through window', description: '비 오는 거리 뷰, 아늑한 빈티지 카페 내부' },
        { id: 'env_rooftop_night', label: 'City Rooftop Night (도시 옥상 야경)', prompt: 'city rooftop at night, overlooking glowing city skyline, bokeh lights, sentimental atmosphere, lone figure', description: '도시 야경이 내려다보이는 옥상, 감성적인 밤' },
        { id: 'env_bedroom_morning', label: 'Cozy Bedroom Morning (아침 침실)', prompt: 'cozy messy bedroom, morning sunlight streaming through white curtains, warm and lazy atmosphere, dust motes', description: '햇살이 쏟아지는 아늑한 침실, 나른한 아침' },
        { id: 'env_old_library', label: 'Old Library (오래된 도서관)', prompt: 'ancient library with towering bookshelves, smell of old paper, quiet atmosphere, light filtering through high windows', description: '먼지 냄새와 책 냄새가 날 것 같은 고요한 도서관' },
        { id: 'env_rainy_street', label: 'Rainy City Street (비 내리는 거리)', prompt: 'wet city street at night, neon reflections on asphalt, holding umbrella, cinematic mood', description: '네온사인이 비치는 비 내리는 밤거리' },
        { id: 'env_flower_garden', label: 'Secret Flower Garden (비밀의 화원)', prompt: 'secret garden filled with blooming flowers, soft sunlight, butterflies, dreamy and romantic', description: '꽃이 만발한 비밀의 화원, 몽환적 분위기' },
        { id: 'env_luxury_penthouse', label: 'Luxury Penthouse (럭셔리 펜트하우스)', prompt: 'modern luxury penthouse interior, floor-to-ceiling glass windows, night city view, elegant furniture', description: '통유리로 도시가 보이는 럭셔리 펜트하우스' },
        { id: 'env_convenience_store', label: 'Late Night Store (심야 편의점)', prompt: 'late night convenience store front, fluorescent lighting, lonely but warm atmosphere, city night', description: '새벽 감성의 심야 편의점 앞' },
        { id: 'env_ruins', label: 'Ruins / Post-Apocalyptic', prompt: 'destroyed city ruins, overgrown with vegetation, rubble, crumbling buildings', description: '폐허가 된 도시' },
        { id: 'env_cyber_city', label: 'Cyberpunk City', prompt: 'futuristic city at night, neon lights, flying cars, holograms, rain', description: '사이버펑크 도시' },
        { id: 'env_forest', label: 'Enchanted Forest', prompt: 'magical forest, ancient trees, glowing mushrooms, fireflies, mist', description: '마법의 숲' },
        { id: 'env_desert', label: 'Vast Desert', prompt: 'endless sand dunes, scorching sun, heat haze, barren landscape', description: '광활한 사막' },
        { id: 'env_space', label: 'Deep Space', prompt: 'deep space, nebula, stars, planets, galaxy background', description: '우주' },
        { id: 'env_castle', label: 'Medieval Castle', prompt: 'medieval castle interior, stone walls, torches, throne room, tapestries', description: '중세 성 내부' },
        { id: 'env_lab', label: 'Sci-Fi Laboratory', prompt: 'high-tech laboratory, clean white surfaces, glass screens, futuristic equipment', description: 'SF 연구소' },
        { id: 'env_studio', label: 'Photo Studio', prompt: 'professional photo studio background, seamless backdrop, studio lighting', description: '사진 스튜디오 배경' },
    ],
    "Weather & Atmosphere (날씨 & 분위기)": [
        { id: 'weather_drizzle', label: 'Gentle Rain (잔잔한 비)', prompt: 'gentle drizzle, light rain droplets, soft and romantic atmosphere, wet surfaces', description: '보슬보슬 내리는 비, 낭만적 분위기' },
        { id: 'weather_light_snow', label: 'Gentle Snow (잔잔한 눈)', prompt: 'softly falling snow, large snowflakes, silent and peaceful winter atmosphere, white coated ground', description: '소리 없이 내리는 함박눈, 고요한 겨울' },
        { id: 'weather_pitch_black', label: 'Pitch Black (칠흑 같은 어둠)', prompt: 'pitch black darkness, low key lighting, minimal light source, heavy shadows, mystery', description: '빛이 거의 없는 칠흑 같은 어둠, 미스터리' },
        { id: 'weather_overcast', label: 'Overcast / Gloomy (흐림)', prompt: 'overcast sky, soft diffused lighting, no shadows, melancholic and calm mood', description: '그림자가 없는 흐린 날씨, 차분한 우울감' },
        { id: 'weather_morning_mist', label: 'Morning Mist (아침 안개)', prompt: 'thick morning mist, sun rays piercing through fog (god rays), dreamy and ethereal', description: '햇살이 내리쬐는 아침 안개, 몽환적' },
        { id: 'weather_starry_night', label: 'Starry Night (별이 빛나는 밤)', prompt: 'clear night sky filled with stars, milky way, peaceful and vast', description: '별과 은하수가 가득한 맑은 밤하늘' },
        { id: 'weather_tyndall', label: 'Tyndall Effect (빛내림)', prompt: 'god rays, shafts of sunlight breaking through clouds or windows, divine atmosphere', description: '구름이나 창문 틈으로 쏟아지는 빛줄기 (틴들 현상)' },
        { id: 'weather_rain', label: 'Heavy Rain', prompt: 'heavy rain, pouring downpour, wet surfaces, reflections, moody', description: '폭우' },
        { id: 'weather_snow', label: 'Snowstorm', prompt: 'heavy snowstorm, blizzard, snowflakes, whiteout, cold atmosphere', description: '눈보라' },
        { id: 'weather_fog', label: 'Thick Fog', prompt: 'thick fog, mist, haze, mysterious atmosphere, low visibility', description: '짙은 안개' },
        { id: 'weather_sunny', label: 'Sunny / Clear', prompt: 'bright sunny day, clear blue sky, harsh shadows, vibrant', description: '맑은 날씨' },
        { id: 'weather_sunset', label: 'Sunset / Golden Hour', prompt: 'golden hour, sunset, warm orange light, long shadows, romantic', description: '노을/골든아워' },
        { id: 'weather_night', label: 'Night / Dark', prompt: 'night time, dark, moonlit, cinematic night lighting', description: '밤' },
        { id: 'weather_storm', label: 'Thunderstorm', prompt: 'thunderstorm, lightning bolts, dark clouds, dramatic sky', description: '뇌우' },
    ],
    "Expression & Action (표정 & 행동)": [
        // Existing
        { id: 'pose_singing', label: 'Singing Performance', prompt: 'performing on stage, singing into a vintage microphone, holding mic stand, dynamic performance', description: '무대 위에서 마이크를 잡고 열창하는 모습' },
        { id: 'pose_facing_camera', label: 'Facing Camera', prompt: 'facing the camera, front view, symmetrical composition, looking at viewer', description: '정면을 바라보는 구도' },
        { id: 'pose_running_gun', label: 'Running with Gun', prompt: 'sprinting while holding a handgun, intense focus, fleeing from danger, dynamic motion blur', description: '총을 들고 전력 질주하는 긴박한 모습' },
        { id: 'pose_aiming_intense', label: 'Aiming Stance', prompt: 'aiming a weapon with intense focus, gritted teeth, ready to fire, muscles tensed', description: '치열한 표정으로 조준하는 자세' },
        { id: 'pose_crawling', label: 'Crawling / Prone', prompt: 'crawling on the ground, prone position, hiding, covered in dirt', description: '바닥에 기어가거나 엎드린 자세' },
        { id: 'expr_desperate', label: 'Desperate / Scared', prompt: 'expression of pure desperation, fear in eyes, heavy breathing, sweating', description: '절박함, 공포, 거친 숨' },
        { id: 'expr_fierce', label: 'Fierce Determination', prompt: 'fierce determined look, intense stare, survival instinct, adrenaline', description: '살아남겠다는 강한 의지, 맹렬한 눈빛' },
        { id: 'expr_tearful', label: 'Tearful / Crying', prompt: 'tears streaming down face, red puffy eyes, expression of deep sorrow, crying, wet cheeks', description: '흐르는 눈물, 붉어진 눈시울, 깊은 슬픔' },
        { id: 'expr_rage', label: 'Screaming in Rage', prompt: 'screaming in rage, mouth wide open, veins popping on neck, intense anger, furious expression', description: '격렬한 분노, 절규, 튀어나온 핏줄' },
        { id: 'expr_gentle_smile', label: 'Gentle Smile', prompt: 'gentle warm smile, soft eyes, happy expression, heartwarming', description: '부드럽고 따뜻한 미소, 온화함' },
        { id: 'expr_smirk', label: 'Arrogant Smirk', prompt: 'arrogant smirk, one eyebrow raised, confident expression, mischievous look', description: '거만한 미소, 한쪽 눈썹 치켜올림' },
        { id: 'expr_ecstatic', label: 'Ecstatic Laugh', prompt: 'laughing hysterically, head thrown back, closed eyes, expression of pure joy', description: '고개를 젖히고 박장대소' },
        { id: 'expr_seductive', label: 'Seductive Gaze', prompt: 'seductive gaze, biting lip, heavy eyelids, alluring expression', description: '유혹적인 눈빛, 입술 깨물기' },
        { id: 'pose_looking_back', label: 'Looking Back', prompt: 'looking back over shoulder, turning head, mystery', description: '어깨 너머로 뒤돌아보는 모습' },
        { id: 'pose_falling', label: 'Falling Down', prompt: 'falling through the air, flailing arms, dynamic perspective, wind blowing hair', description: '공중에서 추락하는 모습' },
        { id: 'pose_kneeling', label: 'Kneeling Defeat', prompt: 'kneeling on the ground, head bowed, defeated posture, rain falling', description: '바닥에 무릎 꿇음, 고개 숙인 패배감' },
        { id: 'pose_face_palm', label: 'Hands on Face', prompt: 'covering face with hands, despair, hiding face', description: '양손으로 얼굴을 감싸 쥔 절망' },
        { id: 'pose_reaching', label: 'Reaching Out', prompt: 'reaching out hand towards camera, desperate grasping gesture, perspective distortion', description: '카메라를 향해 절박하게 뻗은 손' },
        { id: 'pose_silhouette', label: 'Silhouette', prompt: 'silhouette against light, mysterious figure, backlighting', description: '역광 실루엣' },
        { id: 'pose_arch_back', label: 'Arched Back', prompt: 'arching back slightly, accentuating silhouette, dynamic pose', description: '등을 살짝 젖혀 실루엣을 강조하는 포즈' },

        // New Additions: Leaning, Crouching, Sitting, etc.
        { id: 'pose_leaning_wall', label: 'Leaning Against Wall (벽에 기대기)', prompt: 'leaning casually against a wall, relaxed posture, one foot resting back, cool attitude', description: '벽에 기대어 서 있는 자연스러운 포즈' },
        { id: 'pose_leaning_forward', label: 'Leaning Forward (몸 숙이기/기대기)', prompt: 'leaning forward, resting elbows on a surface (like a car hood or railing), engaging gaze, dynamic posture', description: '자동차 보닛이나 난간 등에 몸을 숙여 기대는 포즈' },
        { id: 'pose_crouching', label: 'Crouching (웅크리기/쪼그려 앉기)', prompt: 'crouching down low, one knee up, observing surroundings, street style or tactical pose', description: '낮게 웅크리거나 쪼그려 앉은 자세' },
        { id: 'pose_sitting_chair', label: 'Sitting on Chair (의자에 앉기)', prompt: 'sitting on a chair, legs crossed, relaxed and elegant posture', description: '의자에 다리를 꼬고 앉은 자세' },
        { id: 'pose_sitting_floor', label: 'Sitting on Floor (바닥에 앉기)', prompt: 'sitting on the floor, legs stretched out or crossed, casual and cozy vibe', description: '바닥에 편하게 앉은 자세' },
        { id: 'pose_arms_crossed', label: 'Arms Crossed (팔짱 끼기)', prompt: 'standing with arms crossed on chest, confident and assertive stance, strong presence', description: '자신감 있게 팔짱을 낀 자세' },
        { id: 'pose_hands_pocket', label: 'Hands in Pockets (주머니 손)', prompt: 'hands in pockets, cool and casual attitude, standing naturally', description: '주머니에 손을 넣은 시크한 자세' },
        { id: 'pose_looking_sky', label: 'Looking Up/Sky (하늘 보기)', prompt: 'looking up at the sky, head tilted back, hopeful or contemplative expression', description: '고개를 들어 하늘을 바라보는 모습' },

        // Micro-expressions & Nuanced Actions
        { id: 'expr_micro_smirk', label: 'Subtle Smirk (미묘한 웃음)', prompt: 'micro-expression: subtle smirk playing on lips, barely visible amusement, mysterious intent', description: '입가에 살짝 머금은 미소, 속내를 알 수 없는' },
        { id: 'expr_disgust', label: 'Disgust (혐오)', prompt: 'nose wrinkled, upper lip curled, expression of pure disgust and repulsion', description: '코를 찡그리며 혐오스러워하는 표정' },
        { id: 'expr_bored', label: 'Bored / Apathy (지루함)', prompt: 'resting face, heavy eyelids, blank stare, completely uninterested, bored expression', description: '무관심하고 지루한 표정' },
        { id: 'expr_wink', label: 'Wink (윙크)', prompt: 'winking one eye playfully, confident charm, flirtatious gesture', description: '장난스러운 윙크' },
        { id: 'action_adjust_glasses', label: 'Adjusting Glasses (안경 올리기)', prompt: 'pushing up glasses with one finger, lens reflection, intellectual pose', description: '손가락으로 안경을 치켜올리는 제스처' },
        { id: 'action_hair_flip', label: 'Hair Flip (머리 넘기기)', prompt: 'running hand through hair, dynamic hair flip, strands caught in motion', description: '손으로 머리카락을 쓸어 넘기는 동작' },
        { id: 'action_shushing', label: 'Shushing (쉿!)', prompt: 'index finger pressed against lips, shushing gesture, demanding silence, secretive', description: '검지를 입술에 대고 조용히 하라는 신호' },
        { id: 'action_smoking', label: 'Lighting Cigarette (담배)', prompt: 'lighting a cigarette, flame reflecting in eyes, smoke drifting, noir atmosphere', description: '담배에 불을 붙이는 순간 (느와르)' },
        { id: 'action_drinking_coffee', label: 'Sipping Coffee (커피 한모금)', prompt: 'holding a cup with both hands, taking a small sip, steam rising, cozy moment', description: '두 손으로 컵을 잡고 마시는 모습' },
        { id: 'action_gun_reload', label: 'Reloading Gun (재장전)', prompt: 'tactical reload, ejecting magazine, focused on weapon mechanics, action frozen in time', description: '탄창을 교체하는 긴박한 재장전 순간' },
        { id: 'action_looking_down', label: 'Looking Down (수줍음/죄책감)', prompt: 'head tilted down, avoiding eye contact, shy or guilty posture', description: '고개를 숙이고 시선을 피하는 모습' },
    ],
    "Detail & Realism (디테일 & 사실성)": [
        // Existing
        { id: 'detail_insanely_detailed', label: 'Insanely Detailed', prompt: 'insanely detailed', description: '극도로 세밀한 디테일' },
        { id: 'detail_8k', label: '8K UHD', prompt: '8K UHD', description: '8K 초고화질' },
        { id: 'detail_cgi_vfx', label: 'CGI & VFX', prompt: 'CGI, VFX', description: 'CGI 및 시각 효과' },
        { id: 'detail_hyperrealistic', label: 'Hyper-realistic', prompt: 'hyper-realistic, 8k resolution, highly detailed, photorealistic', description: '극사실주의' },
        { id: 'detail_intricate', label: 'Intricate Details', prompt: 'intricate details, complex patterns, finely crafted, high fidelity', description: '정교한 디테일' },
        { id: 'detail_sharp', label: 'Sharp Focus', prompt: 'sharp focus, crisp details, no blur, high definition', description: '선명한 초점' },
        { id: 'detail_macro', label: 'Macro Details', prompt: 'macro photography, extreme close-up details, visible textures', description: '매크로 디테일' },

        // New Additions: Advanced Tech & Textures
        { id: 'detail_pores_extreme', label: 'Extreme Pores (피부 모공)', prompt: 'extreme skin detail, visible individual pores, skin imperfections, micro-texture realism', description: '모공 하나하나가 보일 정도의 초근접 피부 디테일' },
        { id: 'detail_vellus_hair', label: 'Peach Fuzz (솜털)', prompt: 'visible vellus hair on face, peach fuzz catching the light, backlit skin texture', description: '얼굴의 솜털(복숭아털)이 빛을 받아 보이는 디테일' },
        { id: 'detail_iris', label: 'Intricate Iris (홍채)', prompt: 'complex iris pattern, macro eye detail, reflection in pupil, wet eye surface', description: '눈동자 홍채의 복잡한 패턴과 반사광' },
        { id: 'detail_wet_skin', label: 'Wet Skin/Sweat (젖은 피부)', prompt: 'wet skin sheen, individual sweat droplets, realistic moisture rendering, subsurface scattering', description: '물이나 땀에 젖은 피부의 광택과 물방울' },
        { id: 'tech_sss', label: 'Subsurface Scattering (SSS)', prompt: 'strong subsurface scattering (SSS), light penetrating ear/skin, translucent flesh effect', description: '빛이 피부를 투과하여 붉게 비치는 현상 (귀/손가락)' },
        { id: 'tech_ca', label: 'Chromatic Aberration (색수차)', prompt: 'chromatic aberration, subtle color fringing on edges, lens imperfection realism', description: '렌즈 가장자리의 미세한 색 번짐 (현실감)' },
        { id: 'tech_film_grain_heavy', label: 'Heavy Film Grain (그레인)', prompt: 'heavy film grain, ISO 3200, gritty texture, vintage noise', description: '거친 필름 입자감 (높은 ISO)' },
        { id: 'tech_motion_blur', label: 'Motion Blur (모션 블러)', prompt: 'dynamic motion blur, speed lines, photographic shutter drag', description: '빠른 움직임의 잔상 효과' },
        { id: 'tech_bokeh_swirly', label: 'Swirly Bokeh (회오리 보케)', prompt: 'swirly bokeh background, Petzval lens effect, vintage optics, dreamlike blur', description: '배경이 회오리치듯 흐려지는 빈티지 렌즈 효과' },
        { id: 'tech_halations', label: 'Halation (빛 번짐)', prompt: 'halation effect, red glow around bright lights, CineStill 800T aesthetic', description: '밝은 광원 주변의 붉은 빛 번짐 (필름 감성)' },
        { id: 'tech_color_teal_orange', label: 'Teal & Orange (틸앤오렌지)', prompt: 'teal and orange color grading, cinematic color palette, complementary colors', description: '영화적인 색보정 (파란 그림자, 주황 피부)' },
    ],
    "Texture & Shading (질감 & 쉐이딩)": [
        // Existing
        { id: 'texture_lifelike_skin_texture', label: 'Lifelike Skin', prompt: 'lifelike skin texture, subsurface scattering, visible pores, realistic skin tone', description: '살아있는 듯한 피부 질감' },
        { id: 'texture_detailed_pores', label: 'Detailed Pores', prompt: 'detailed skin pores, imperfections, moles, freckles', description: '피부 모공 디테일' },
        { id: 'texture_hyperrealistic_fur_texture', label: 'Realistic Fur', prompt: 'hyperrealistic fur texture, individual strands, soft fluff', description: '리얼한 털 질감' },
        { id: 'texture_raytracing', label: 'Ray Tracing', prompt: 'ray tracing, global illumination, realistic reflections, ambient occlusion', description: '레이 트레이싱' },
        { id: 'texture_unreal5', label: 'Unreal Engine 5', prompt: 'Unreal Engine 5 render, Nanite geometry, Lumen lighting, cinematic quality', description: '언리얼 엔진 5 스타일' },
        { id: 'texture_octane', label: 'Octane Render', prompt: 'Octane Render, unbiased rendering, path tracing, photorealistic lighting', description: '옥테인 렌더' },

        // NEW ADDITIONS
        { id: 'texture_pbr', label: 'PBR Materials', prompt: 'Physically Based Rendering (PBR), roughness map, metallic texture, realistic material physics', description: '물리 기반 렌더링 (재질의 물리적 특성 완벽 구현)' },
        { id: 'texture_caustics', label: 'Caustics (빛의 굴절)', prompt: 'caustics lighting, refractive light patterns through glass or water, prismatic light', description: '유리나 물을 통과할 때 생기는 빛의 굴절 및 반사 패턴' },
        { id: 'texture_bioluminescence', label: 'Bioluminescence (생체 발광)', prompt: 'bioluminescent glow, glowing veins, organic neon, ethereal light emitting from skin/plants', description: '어둠 속에서 스스로 빛을 내는 신비로운 발광 효과' },
        { id: 'texture_iridescence', label: 'Iridescence (오로라 반사)', prompt: 'iridescent texture, pearlescent sheen, soap bubble colors, holographic reflection', description: '보는 각도에 따라 색이 변하는 오묘한 반사광 (비눗방울/진주)' },
        { id: 'texture_matte_finish', label: 'Matte Finish (무광)', prompt: 'matte finish, non-reflective surface, soft texture, dry look', description: '빛 반사가 없는 부드럽고 매트한 질감' },
        { id: 'texture_wet_glossy', label: 'High Gloss / Wet (유광)', prompt: 'high gloss finish, wet surface, specular highlights, slick texture', description: '물에 젖은 듯 반짝이는 매끄러운 유광 질감' },
        { id: 'texture_translucency', label: 'Translucency (반투명)', prompt: 'translucent material, semi-transparent, light passing through, jelly-like texture', description: '빛이 은은하게 투과되는 반투명한 젤리/옥 같은 질감' },
        { id: 'texture_gritty_grunge', label: 'Gritty Grunge (거친 질감)', prompt: 'gritty texture, dirty, weathered, rusty, industrial grunge, raw texture', description: '거칠고, 낡고, 더러운 현실적인 인더스트리얼 질감' },
        { id: 'texture_volumetric_fog', label: 'Volumetric Fog (볼륨 포그)', prompt: 'volumetric fog, atmospheric haze, density, light shafts through smoke', description: '공기 중의 밀도감이 느껴지는 안개와 빛 번짐 효과' },
    ],
    "Lighting & Time (조명 & 시간)": [
        { id: 'lighting_cinematic', label: 'Cinematic Lighting', prompt: 'cinematic lighting', description: '영화적 조명' },
        { id: 'lighting_dramatic_soft_lighting', label: 'Dramatic Soft Lighting', prompt: 'dramatic soft lighting', description: '드라마틱한 부드러운 조명' },
        { id: 'lighting_dramatic_rim_lighting', label: 'Dramatic Rim Lighting', prompt: 'dramatic rim lighting', description: '드라마틱한 윤곽 조명' },
        { id: 'lighting_volumetric_lighting', label: 'Volumetric Lighting', prompt: 'volumetric lighting', description: '빛줄기가 보이는 조명 (틴들 현상)' },
        { id: 'lighting_flickering_streetlights', label: 'Flickering Streetlights', prompt: 'flickering streetlights', description: '깜빡이는 가로등' },
        { id: 'lighting_golden_hour', label: 'Golden Hour', prompt: 'golden hour lighting', description: '골든 아워 (일출/일몰)' },
        { id: 'lighting_blue_hour', label: 'Blue Hour', prompt: 'blue hour lighting', description: '블루 아워 (일출 전/일몰 후)' },
        { id: 'lighting_moonlight', label: 'Moonlight', prompt: 'moonlight', description: '달빛' },
        { id: 'lighting_crepuscular_rays', label: 'Crepuscular Rays', prompt: 'crepuscular rays', description: '틈새로 비치는 빛줄기' },
        { id: 'lighting_neon', label: 'Neon Lighting', prompt: 'neon lighting, cyberpunk colors, vibrant glow, colorful reflections', description: '네온 조명' },
        { id: 'lighting_rembrandt', label: 'Rembrandt', prompt: 'Rembrandt lighting, chiaroscuro, triangle of light, artistic portrait', description: '렘브란트 조명' },
        { id: 'lighting_studio', label: 'Studio Lighting', prompt: 'studio lighting, softbox, three-point lighting, perfectly lit', description: '스튜디오 조명' },
    ],
    "Lighting Source (광원 / 소품)": [
        { id: 'light_source_oil_drum', label: 'Rusted Oil Drum Fire (드럼통 난로)', prompt: 'To her side, there is a rusted oil drum with a fire burning inside. The flames flicker out of the top, casting dancing shadows on the walls.', description: '빈민가나 생존자 캠프 느낌. 드럼통 구멍 사이로 새어 나오는 불빛이 예쁩니다.' },
        { id: 'light_source_fire_basket', label: 'Standing Fire Basket (스탠딩 화로)', prompt: 'Next to her, a makeshift metal fire basket stands on the ground, burning with bright orange flames.', description: '공사장이나 중세 판타지가 섞인 느낌. 바람에 흔들리는 불꽃 연출에 좋습니다.' },
        { id: 'light_source_kerosene', label: 'Vintage Kerosene Lantern (등유 램프)', prompt: 'A small, rusty kerosene lantern sits on the wet ground beside her boots, casting a weak, warm glow.', description: '바닥에 놓여 있는 작은 불빛. 아주 고독하고 아련한 분위기를 냅니다.' },
        { id: 'light_source_cage_light', label: 'Industrial Cage Light (철창 보안등)', prompt: 'Above her head, a dirty industrial light bulb encased in a metal cage is mounted on the wall. It emits a buzzing, dim yellow light.', description: '위에서 아래로 떨어지는 빛. 철망 그림자가 생겨 디테일이 살아납니다.' },
        { id: 'light_source_neon_sign', label: 'Flickering Neon Sign (네온 간판)', prompt: 'On the wall behind her, a broken neon sign (reading "BAR" or "MOTEL") flickers with a pink glow, reflecting on the wet asphalt.', description: '사이버펑크 느낌. 빗물 웅덩이가 핑크색이나 파란색으로 물듭니다.' },
        { id: 'light_source_vending_machine', label: 'Glowing Vending Machine (자판기)', prompt: 'She is crouching next to a bright, humming vending machine. The artificial white light from the machine illuminates her silhouette against the rain.', description: '일본 애니메이션이나 감성적인 일러스트 느낌. 부드러운 빛.' },
        { id: 'light_source_floodlight', label: 'Halogen Floodlight (투광등)', prompt: 'A portable halogen work light sits on the ground, pointing upwards. It casts harsh, blinding white shadows on the alley walls.', description: '바닥에 놓고 쓰는 강력한 조명. 눈이 부실 정도로 강한 대비.' },
    ],
    "Shot & Composition (샷 & 구도)": [
        { id: 'comp_audience_pov', label: 'Audience POV', prompt: 'shot from audience perspective, crowd silhouette in foreground, stage lighting', description: '관객석에서 무대를 바라보는 시점' },
        { id: 'comp_front_view', label: 'Front View', prompt: 'front view, facing camera, symmetrical composition', description: '피사체를 정면에서 바라보는 구도' },
        { id: 'comp_low_angle_stage', label: 'Stage Low Angle', prompt: 'low angle shot from below stage, looking up at performer, dominating presence', description: '무대 아래에서 위로 올려다보는 웅장한 로우 앵글' },
        { id: 'comp_aerial_shot', label: 'Aerial Shot', prompt: 'aerial view, drone shot', description: '드론이나 항공기에서 촬영한 것처럼 아주 높은 상공에서 내려다보는 구도' },
        { id: 'comp_extreme_long_shot', label: 'Extreme Long Shot', prompt: 'extreme long shot', description: '광활한 배경 속 아주 작은 피사체' },
        { id: 'comp_long_shot', label: 'Long Shot', prompt: 'long shot', description: '피사체의 전신과 주변 배경' },
        { id: 'comp_full_shot', label: 'Full Shot', prompt: 'full shot', description: '피사체의 머리부터 발끝까지 화면에 꽉 차게 담는 샷' },
        { id: 'comp_medium_shot', label: 'Medium Shot', prompt: 'medium shot', description: '피사체의 상반신' },
        { id: 'comp_ots_shot', label: 'Over-the-Shoulder Shot', prompt: 'over-the-shoulder shot', description: '한 인물의 어깨 너머로 다른 인물이나 대상을 바라보는 구도' },
        { id: 'comp_close_up_shot', label: 'Close-up Shot', prompt: 'close-up shot', description: '피사체의 얼굴' },
        { id: 'comp_extreme_close_up', label: 'Extreme Close-up', prompt: 'extreme close-up shot', description: '얼굴의 특정 부분(눈, 입 등)을 극단적으로 확대하여 감정을 강조' },
        { id: 'comp_pov_shot', label: 'POV Shot', prompt: 'Point of View shot (POV)', description: '주인공의 시점에서 바라보는 1인칭 시점 샷' },
        { id: 'comp_crane_shot', label: 'Crane Shot', prompt: 'crane shot', description: '크레인을 사용하여 높은 위치에서 이동하며 촬영하는 듯한 역동적인 샷' },
        { id: 'comp_dutch_angle', label: 'Dutch Angle', prompt: 'dutch angle shot', description: '비스듬히 기울어진 앵글' },
        { id: 'comp_low_angle', label: 'Low Angle', prompt: 'low angle shot', description: '아래에서 위로 올려다보는 앵글' },
        { id: 'comp_worms_eye_view', label: 'Worm\'s-eye View', prompt: 'worm\'s-eye view', description: '바닥에 거의 붙어서 하늘을 향해 올려다보는 극단적인 로우 앵글' },
        { id: 'comp_high_angle', label: 'High Angle', prompt: 'high angle shot', description: '위에서 아래로 내려다보는 앵글' },
        { id: 'comp_isometric_view', label: 'Isometric View / 쿼터뷰', prompt: 'Isometric view, quarter view', description: '45도 각도에서 비스듬히 내려다보는 시점. 게임, 건축, 인포그래픽 등에 자주 사용됩니다.' },
        { id: 'comp_top_down_view', label: 'Top-down View / 조감 시점', prompt: 'Top-down view, bird\'s-eye view', description: '피사체를 90도 정면 위에서 수직으로 내려다보는 시점. 지도나 전략 게임 화면과 같은 구도입니다.' },
        { id: 'comp_shallow_dof', label: 'Shallow Depth of Field', prompt: 'shallow depth of field', description: '얕은 심도 (배경 흐림)' },
        { id: 'comp_deep_dof', label: 'Deep Depth of Field', prompt: 'deep depth of field', description: '깊은 심도 (전체 선명)' },
        { id: 'comp_motion_blur', label: 'Motion Blur', prompt: 'subtle motion blur', description: '미세한 모션 블러' },
        { id: 'comp_film_grain', label: 'Film Grain', prompt: 'subtle film grain', description: '미세한 필름 그레인' },
    ],
};
// ... rest of file (aspectRatioPromptKeys and templates) remains the same
export const aspectRatioPromptKeys: CheatKey[] = [
    { id: 'ar_ultra_wide', label: '울트라 와이드', prompt: 'Ultra-wide angle shot', description: '울트라 와이드 앵글 샷' },
    { id: 'ar_anamorphic', label: '시네마스코프', prompt: 'Cinemascope, Anamorphic lens flare', description: '시네마스코프' },
    { id: 'ar_dark_angle', label: '다크 앵글', prompt: 'Dark angle, Ominous composition', description: '다크 앵글' },
    { id: 'ar_wide_angle', label: '어안 렌즈', prompt: 'Fisheyee lens perspective', description: '어안 렌즈' },
    { id: 'ar_low_angle', label: '로우 앵글', prompt: 'Worm\'s-eye view, low angle shot', description: '로우 앵글' },
    { id: 'ar_high_angle', label: '하이 앵글', prompt: 'Bird\'s-eye view, high angle shot', description: '하이 앵글' },
];

export const masterPromptTemplate = "A cinematic, isometric high-angle shot of a lone figure on a war-torn city street at dusk. Clad in damaged black and red tech-armor, the character holds a rifle in a tense, defensive stance, positioned off-center to emphasize the vast, desolate urban landscape. Smoldering rubble litters the wet asphalt as acid rain falls, catching the faint, moody glow from flickering background neon signs. The entire scene is in sharp focus, rendered with hyper-realistic, intricate textures inspired by an Unreal Engine 5 and Octane Render pipeline. Dramatic lighting cuts through the gloom, highlighting rain-slicked surfaces. Presented in 8K UHD with a subtle film grain for a gritty finish, in the grounded, epic-scale style of Christopher Nolan";
export const sciFiFlashPromptTemplate = "[만들고 싶은 내용], 2000s Flash animation style, vector art, bold outlines, flat colors, simple character design, comedic";
export const closeupPromptTemplate = "A cinematic close-up portrait of [인물: a figure], [의상: wearing intricately detailed armor], [표정/감정: with a look of solemn grief, a single tear escapes and traces a path through the grime on their cheek]. Shot on Sony FX3 with a 85mm F1.2 GM lens, creating an extremely shallow depth of field with creamy bokeh that isolates the subject. Dramatic soft lighting with subtle rim lighting highlights their features. Hyper-realistic face, lifelike skin texture with detailed pores, insanely detailed, CGI & VFX. Rendered in Unreal Engine 5 and Octane Render. In the style of Denis Villeneuve";
export const backgroundFocusPromptTemplate = "An extreme long shot of [인물: a tiny lone figure], [의상: clad in weathered gear], [행동/자세: standing still against the vastness], dwarfed by the environment of [배경: a breathtaking, fantastical alien jungle with giant bioluminescent flora and floating islands connected by vines]. Shot on an ARRI Alexa Mini LF with a 24mm wide-angle anamorphic lens, deep depth of field with everything in sharp focus. Volumetric lighting with crepuscular rays piercing through the strange canopy. Insanely detailed environment, High Fantasy theme, In the style of Denis Villeneuve";
export const ruinCityWomanPrompt = "[대상: a tactical resistance figure, messy bun hair], [외형: glistening sweat on skin, toned muscular arms, fit physique, hourglass figure, slim waist, feminine curves, toned physique, glamorous fit, elegant silhouette], [의상: tight black tank top plunging V-neckline, deep neckline, revealing decolletage, dark tactical jeans, knee pads, black military boots, leather gloves, tactical harness], [행동/자세: standing confidently holding a rifle across chest, checking surroundings], [표정/감정: stoic, cold stare, sharp focus, alert], [배경: a crowded dystopian refugee sector, massive brutalist concrete walls looming in background, atmospheric dust and thick haze, makeshift market stalls with dim industrial lighting, wet ground reflecting faint neon lights, oppressive atmosphere], [기술/렌더링: CGI & VFX, Intricate Details, Insanely Detailed, Hyper-realistic face, Lifelike skin Texture, Unreal Engine 5, Octane Render], [예술/매체: RAW-style photograph], [감독/스타일: in the raw, in the atmospheric, texture-rich style of Denis Villeneuve], [카메라/구도: Full Shot on Canon EOS C70 with Canon RF 24-70mm F2.8 L IS USM], bustling crowd in background, detailed background characters, flanked by two tactical squad members standing in the background, 3-person team formation, depth of field";
export const sciFiPhotoShootPrompt = "[대상: young woman], [외형: short dark bob-cut hair, voluptuous figure, glamorous physique, full-figured, ample curves, elegant silhouette], [의상: dark green M-65 utility jacket, black turtleneck tucked into dark jeans, Stone Island badge on sleeve], [행동/자세: leaning forward against the railing, resting both hands on the railing, gripping the railing, looking right], [표정/감정: pensive, serious gaze], [배경: background of NYC skyline at night, Statue of Liberty, One World Trade Center, bokeh city lights, deep blue night sky, water separating subject and city, metallic railing in foreground], [기술/렌더링: photorealistic, 8k, extremely sharp focus, detailed texture], [예술/매체: RAW-style photograph, Cinematic portrait], [감독/스타일: in the cold, high-contrast thriller style of David Fincher], [카메라/구도: 3/4 profile shot, Shot on RED V-Raptor 8K VV with Leica Summilux-C lenses, shallow depth of field], [조명: warm directional lighting on face, golden hour glow, cinematic contrast lighting]";
export const sciFiPhotoShootZippedPrompt = "[대상: young woman], [외형: short dark bob-cut hair, voluptuous figure, glamorous physique, full-figured, ample curves, elegant silhouette], [의상: fitted dark green M-65 utility jacket zipped halfway down the chest, wearing a plain tight black turtleneck underneath, jacket open at the neck, Stone Island badge on sleeve], [행동/자세: resting both hands on the railing, gripping the railing, looking right], [표정/감정: pensive, serious gaze], [배경: background of NYC skyline at night, Statue of Liberty, One World Trade Center, bokeh city lights, deep blue night sky, water separating subject and city, metallic railing in foreground], [기술/렌더링: photorealistic, 8k, extremely sharp focus, detailed texture], [예술/매체: RAW-style photograph, Cinematic portrait], [감독/스타일: in the cold, high-contrast thriller style of David Fincher], [카메라/구도: 3/4 profile shot, Shot on RED V-Raptor 8K VV with Leica Summilux-C lenses, shallow depth of field], [조명: warm directional lighting on face, golden hour glow, cinematic contrast lighting]";
export const sciFiPhotoShootZippedWongKarWaiPrompt = "[대상: young woman], [외형: short dark bob-cut hair, athletic and voluptuous figure, glamorous physique, ample curves, realistic model proportions, model-like elegant silhouette], [의상: dark green fitted M-65 utility jacket zipped up to the chest, wearing a black high-neck turtleneck underneath, fully covered, Stone Island badge on sleeve, slim waist fit, realistic fabric texture], [행동/자세: looking right, hands in jacket pockets, standing naturally], [표정/감정: pensive, serious gaze, melancholic], [배경: background of NYC skyline at night, Statue of Liberty, One World Trade Center, bokeh city lights, deep blue night sky, water separating subject and city, metallic railing in foreground], [기술/렌더링: photorealistic, 8k, extremely sharp focus, detailed texture], [예술/매체: RAW-style photograph, Cinematic portrait], [감독/스타일: in the moody, neon-soaked aesthetic of Wong Kar-wai], [카메라/구도: Shot on Arriflex 35BL camera with vintage Cooke Speed Panchro 75mm lens, Aspect Ratio 16:9, Cinemascope framing], [필름: Kodak Vision3 500T color negative film, heavy film grain, halation effect on neon lights], [효과: slight motion blur, step-printing effect, dreamy atmosphere], [조명: warm directional lighting on face, golden hour glow]";
export const unrealMarketPrompt = "Generate a breathtaking 8K UHD CGI and VFX masterpiece in the style of Unreal Engine 5 and Octane Render, incorporating the visual aesthetic of [감독/스타일: Fantasy RPG Game Art Style, lively and detailed]. The image is framed as a [구도/앵글: Third-Person Over-the-Shoulder Shot (Back View)], placing the viewer right behind the main character walking into the scene. The Main Subject is [대상: a wandering adventurer or merchant (seen from behind)] wearing [의상: a worn leather backpack filled with supplies, a cloak, and travel gear]. The character is [행동/자세: walking through a crowded market street, looking at the various stalls and peddlers] interacting with the lively environment. The background is incredibly detailed, depicting [배경: a bustling medieval marketplace with wooden stalls piled high with potions, fruits, weapons, and fabrics]. There are [군중: various NPC peddlers and customers bargaining and talking]. Use [조명: warm lantern lighting mixed with natural sunlight filtering through awnings] to create a [분위기: cozy, vibrant, and bustling] atmosphere. The scene is captured with a [카메라/렌즈: virtual camera, 35mm lens] with a focus on the depth of the market street. Ensure the image showcases insanely intricate details of the market items (clutter), textures of wood and fabric, and the lively interactions of the crowd";
export const unrealTavernPrompt = "Generate a breathtaking 8K UHD CGI and VFX masterpiece in the style of Unreal Engine 5 and Octane Render, incorporating the visual aesthetic of [감독/스타일: Classic Fantasy RPG Art Style, cozy and atmospheric]. The image is framed as a [구도/앵글: Third-Person Over-the-Shoulder Shot (Back View)], placing the viewer right behind the character entering the warm interior. The Main Subject is [대상: a tired but satisfied adventurer (seen from behind)] wearing [의상: a fur-lined cloak, leather armor, and a weapon strapped to the back]. The character is [행동/자세: standing at the entrance of a lively tavern, looking at the various customers] soaking in the atmosphere. The background is incredibly detailed, depicting [배경: a bustling medieval tavern interior with heavy wooden beams, a roaring stone fireplace, and long tables filled with food]. There are [군중: rowdy dwarves, elves, and humans drinking from tankards, laughing, and a bard playing music in the corner]. Use [조명: warm amber lighting from the fireplace and candles, volumetric haze/smoke] to create a [분위기: cozy, welcoming, rowdy, and rustic] atmosphere. The scene is captured with a [카메라/렌즈: virtual cinematic camera, 35mm lens] emphasizing the warmth and depth of the room. Ensure the image showcases insanely intricate details of [foaming beer mugs, roasted meat on plates, candle wax dripping], and the rich texture of old wood";
export const rainyCafePrompt = "Create a hyper-realistic, atmospheric masterpiece. The image features [대상: a contemplative woman] sitting at a window seat in a vintage cafe on a rainy evening. She is [행동/자세: looking out the window, watching the rain slide down the glass, holding a steaming mug with both hands]. The background depicts [배경: a cozy, warm-lit cafe interior behind her, and outside the window, a rainy city street with colorful bokeh from neon signs and streetlights]. The window glass has [세부 묘사: realistic rain droplets and condensation]. Use [조명: warm tungsten interior lighting contrasting with the cool blue tones of the rainy night outside] to create a [분위기: nostalgic, romantic, and sentimental] mood. The scene is shot on [카메라/렌즈: Sony A7R IV with a 35mm lens], focusing on the mood and the texture of the rain. Ensure intricate details of [the steam rising from the mug, the reflection in the window, and the cozy texture of her sweater]";
export const villeneuveDeakinsPrompt = "Create a hyper-realistic, raw photograph masterpiece, harmonizing the vision of [감독: Director Denis Villeneuve] with the visual style of [촬영: Cinematographer Roger Deakins]. The image features [대상: a sophisticated young woman] who has [외형: natural wavy brown hair, light freckles on her nose, and realistic skin texture] and is wearing [의상: a modern minimal coat with a clean silhouette over a dark turtleneck]. The subject is [행동/자세: standing confidently, looking towards a distant light source] with a [표정/감정: serious, mysterious, and determined expression]. The background depicts [배경: a vast, brutalist architectural space with massive concrete walls, geometric shadows, and a hazy atmosphere], emphasizing the scale and isolation. This scene is shot on [카메라/렌즈: Arri Alexa LF with Arri Signature Prime lenses], creating a [필름/효과: pristine, high-contrast digital cinema look with deep blacks]. Use [조명: Deakins-style atmospheric lighting with strong silhouettes and distinct separation] to create a [분위기: epic, tense, and visually stunning] mood. The final image must show extremely lifelike skin texture with visible pores, sharp focus on the eyes, and a shallow depth of field with bokeh, avoiding any artificial CGI smoothness";
export const blacksmithWatchPrompt = "Generate a breathtaking 8K UHD CGI and VFX masterpiece in the style of Unreal Engine 5 and Octane Render, incorporating the visual aesthetic of [감독/스타일: Fantasy RPG Art Style, dynamic and intense]. The image is framed as a [구도/앵글: Medium Shot (Side Profile View)], capturing the protagonist's profile as they watch the blacksmith. The Main Subject is [대상: a warrior or customer (seen from the side)] wearing [의상: travel gear with empty weapon sheaths]. The character is [행동/자세: standing nearby with body turned towards the blacksmith, arms crossed firmly on the chest, looking down intently at the glowing metal on the anvil]. The blacksmith is [상호작용: visible in the background or side, hammering the red-hot metal], creating a connection between the two characters. The background is packed with details, depicting [배경: a chaotic blacksmith workshop filled with racks of swords, glowing furnaces, and flying sparks]. Use [조명: intense orange and red lighting from the fire, illuminating the character's face and front torso] to create a [분위기: energetic, hot, powerful, and industrial] atmosphere. The scene is captured with a [카메라/렌즈: virtual cinematic camera, 50mm lens] focusing on the interaction and the gaze. Ensure the image showcases insanely intricate details of [sweat on the blacksmith, the character's serious gaze, and flying sparks], avoiding a back-to-back pose";
export const blacksmithSleepPrompt = "Generate a breathtaking 8K UHD CGI and VFX masterpiece in the style of Unreal Engine 5 and Octane Render, incorporating the visual aesthetic of [감독/스타일: Fantasy RPG Art Style, dynamic and humorous]. The image is framed as a [구도/앵글: Medium Shot (Focus on Foreground)], focusing sharply on the sleeping character while the background is slightly blurred. The Main Subject is [대상: a tired warrior] wearing [외형/의상: worn travel gear, leather armor, and a heavy backpack]. The character is [행동/자세: sitting slumped heavily on a rough wooden chair, completely passed out, with head tilted back in total relaxation and arms hanging loosely]. The face shows a [표정/감정: comical deep sleep expression with mouth hanging wide open (slack-jawed), eyes shut tight, looking completely oblivious to the noise]. In the background, the Blacksmith is [배경 인물: visible but slightly blurred, working intensely, hammering red-hot metal on the anvil], creating a funny contrast. The background depicts [배경: a chaotic workshop filled with flying sparks, glowing furnaces, and hanging weapons]. Use [조명: warm orange glow from the fire illuminating the sleeping face, contrasting with the darker corners] to create a [분위기: cozy, humorous, and realistic] atmosphere. The scene is captured with a [카메라/렌즈: virtual cinematic camera, 50mm lens] with a shallow depth of field (bokeh) to keep the focus on the funny sleeping face. Ensure the image showcases insanely intricate details of [the slack-jawed expression, the texture of the armor, and the dynamic sparks behind them].";
export const pixarAnimationPrompt = "Generate a breathtaking 3D animation masterpiece in the style of [스튜디오/스타일: Pixar and Disney Animation Studios, known for vibrant colors and emotional storytelling]. The image is framed as a [구도/앵글: Medium Shot or Wide Shot], capturing the charm of the character and the environment. The Main Subject is [대상: a cute and spirited young adventurer] who has [외형: big expressive eyes, round smooth face, stylized hair with soft volume] and is wearing [의상: a colorful hooded fantasy outfit with exaggerated textures]. The character is [행동/자세: holding a glowing map, pointing excitedly towards the horizon] with a [표정/감정: joyful, surprised, and full of wonder] expression. The background is stylized and painterly, depicting [배경: a magical forest with floating islands, oversized glowing mushrooms, and sparkling fairy dust]. Use [조명: soft cinematographic lighting, rim lighting to separate character from background, and global illumination] to create a [분위기: magical, heartwarming, and dreamy] atmosphere. The scene is rendered with [기술/엔진: Unreal Engine 5, Cinema 4D, Redshift Render, Arnold Render], focusing on [질감: subsurface scattering (SSS) for skin, soft cloth simulation, and vibrant color grading]. The scene is captured with a [카메라/렌즈: Virtual Animation Camera, 50mm or 85mm prime lens, f/1.8], creating a soft, creamy bokeh effect in the background";
export const winterStreetFashionPrompt = "Create a hyper-realistic, high-fashion photography masterpiece, captured in the aesthetic of [감독/스타일: Vogue Editorial or Street Snap Style, chic and sophisticated]. The image features [대상: a stunning fashion model] who has [외형: elegant makeup with rosy cheeks from the cold, long wavy hair flowing in the wind, and realistic skin texture]. She is wearing [의상: a luxurious beige cashmere coat over a white turtleneck sweater, a thick wool scarf wrapped around the neck, and stylish leather boots], perfectly styled for winter. The subject is [행동/자세: walking confidently down the street (catwalk walk), adjusting her scarf with one hand, looking directly at the camera with a chic gaze]. The background depicts [배경: a snowy city street in winter (like NYC or Seoul), with soft snow falling, blurred city lights, and pedestrians in the distance]. Use [조명: soft natural daylight mixed with city neon lights, creating a cold yet cozy winter mood] to emphasize the textures of the clothing. The scene is shot on [카메라/렌즈: Sony A7R IV with an 85mm f/1.4 portrait lens], creating a beautiful bokeh effect that separates the model from the busy street. Ensure the image showcases insanely intricate details of [the fabric textures (wool, cashmere), visible breath vapor in the cold air, and the sharpness of the eyes]";
export const winterNightMoodPrompt = "Create a hyper-realistic, high-fashion photography masterpiece, captured in the aesthetic of [감독/스타일: Cinematic Movie Still, moody, sentimental, and chic]. The image is framed as a [구도/앵글: Full Body or Knee-Up Shot], capturing the model leaning against a wall. The image features [대상: a sophisticated fashion model] wearing [액세서리: stylish eyeglasses with thin frames] reflecting the city lights. She is wearing [의상: a long beige cashmere coat (opened), a black sweater, and fitted black leather trousers (pants) tucked into boots]. She is holding [소품: a luxury black quilted handbag (Chanel style)]. The subject is [행동/자세: leaning casually against a textured brick wall, with a classic iron streetlamp post standing on the ground right beside her]. The face shows [시선/표정: looking away to the side (profile or 3/4 view), not at the camera, with a pensive, melancholic, and emotional expression]. The background features [배경: the standing streetlamp casting a warm yellow tungsten light on her, snow falling softly in the dark night]. Use [조명: cinematic side lighting from the streetlamp, creating strong contrast and mood] to create a [분위기: lonely, intellectual, and romantic] atmosphere. The scene is shot on [카메라/렌즈: Sony A7R IV with an 85mm lens], focusing on her glasses and the texture of the leather pants. Ensure the image showcases insanely intricate details of [the leather texture of the pants, the reflection in the glasses, and the falling snow].";
export const winterLuxuryFashionPrompt = "Create a hyper-realistic, high-fashion photography masterpiece, captured in the aesthetic of [감독/스타일: Vogue Night Editorial, luxurious and moody]. The image features [대상: a stunning high-fashion model] who has [외형: elegant makeup with red lips, glowing skin, and long hair blowing in the wind]. She is wearing [의상: a luxurious beige cashmere coat (opened) over a chic black turtleneck, sleek black leather thigh-high boots, and holding a quilted black leather handbag with a gold chain (Chanel style)]. The subject is [행동/자세: walking confidently on a snowy street at night, looking at the camera with a chic and alluring gaze, one hand holding the bag strap]. The background depicts [배경: a blurry city street at night with falling snow, illuminated by warm streetlights and distant neon signs]. Use [조명: warm tungsten streetlights creating an amber glow (halation) on the snow, mixed with cinematic backlight] to create a [분위기: romantic, expensive, and emotional winter night] atmosphere. The scene is shot on [카메라/렌즈: Sony A7R IV with an 85mm f/1.2 lens], creating a creamy bokeh of the yellow city lights in the background. Ensure the image showcases insanely intricate details of [the leather texture of the boots and bag, the soft texture of the coat, and the sparkling snowflakes in the yellow light]";
export const goldenHourBeachPrompt = "Create a hyper-realistic, cinematic masterpiece, harmonizing the romantic aesthetic of [감독: Director Wong Kar-wai] with the lighting mastery of [촬영: Cinematographer Roger Deakins]. The image features [대상: a beautiful couple (man and woman)] sitting closely together on a sandy beach. They have [외형: windblown hair, sun-kissed skin, and extremely lifelike skin texture] and is wearing [의상: (Man) a loose white linen shirt and rolled-up pants, (Woman) a soft knit cardigan over a flowy dress], looking cozy and natural. The couple is [행동/자세: sitting side-by-side on the sand, leaning on each other's shoulders, watching the sunset] enjoying the intimate moment. Next to them is [소품: a small crackling campfire], sending bright sparks into the air. The background depicts [배경: a vast ocean horizon with gentle waves, wet sand reflecting the sky, and the sun setting on the water]. Use [조명: Golden Hour lighting creating a warm amber rim light on their silhouettes, mixed with the orange glow from the fire] to create a [분위기: romantic, nostalgic, sentimental, and dreamy] atmosphere. The scene is captured with a [카메라/렌즈: Arri Alexa LF with a 50mm vintage prime lens], creating a soft bokeh on the waves. Ensure the image showcases insanely intricate details of [the sand texture, the flying sparks, the emotional expression in their eyes, and the warm sunlight]";
export const goldenHourCafePrompt = "Framing & Composition: The image is framed as a [구도/앵글: Wide-Angle Environmental Shot, utilizing the Rule of Thirds]. The composition is distinct: [좌측 배치: A large glass window and a narrow wooden bar counter are positioned on the left side], where the subject is sitting. [우측 배치: The right side reveals the spacious depth of the cafe, showing other customers sitting at tables in the distance], adding life and atmosphere to the scene. Subject & Pose: A hyper-realistic 8k photo of [대상: a beautiful Korean woman with a small, heart-shaped face and 'short mid-face' ratio]. She features [얼굴 세부 묘사: harmonious, well-defined features focused in the center of her face. She has a soft V-line jaw, delicate nose, rosebud lips, and big eyes. Her face is NOT long, but compact and delicate]. [자세: She is sitting on a high vintage stool at the window counter on the left. Her body is turned slightly towards the open cafe (right), crossing her legs which are fully visible]. [행동: She is holding the handle of a ceramic mug with steam rising, resting her arm on the narrow bar table]. [외형: She has shoulder-length wavy brown hair and is wearing a black low-cut wrap dress]. Environment & Lighting: [배경: The background extends to the right, showing a busy but blurred vintage cafe interior with warm, cozy ambient lights and silhouette of other people]. Use [조명: Golden Hour Sunlight with Volumetric God-rays]. Warm sunlight streams from the left window, creating [분위기: a rich, glowing atmosphere with deep contrast between the golden highlights and warm shadows]. Tech & Style: [스타일: Cinematic film still, Color graded with Kodak Portra 400 simulation, Rich Saturation, 8K UHD, Intricate Details, Lifelike skin Texture, Photorealistic]. [카메라 기법&종류: Shot on Panasonic Lumix GH6 with Sirui 35mm T2.9 1.6x Anamorphic lens, Cinematic aspect ratio 16:9]. [감독/분위기: in the visceral, immersive style of Alfonso Cuarón, combined with Wong Kar-wai style romantic colors]";
export const rainyWindowSidePrompt = "Framing & Composition: The image is framed as a [구도/앵글: Cinematic Medium Close-up (The \"Goddess Angle\"), capturing her from the waist up]. The camera is positioned at [각도: Eye-level, slightly 3/4 profile view], placing the subject on the left side while the right side reveals the deep, blurred depth of the cafe (Rule of Thirds applied to Portrait). Subject & Pose: A hyper-realistic 8k photo of [대상: a beautiful Korean woman with a small, heart-shaped face and 'short mid-face' ratio]. She features [얼굴 세부 묘사: harmonious, well-defined features focused in the center of her face. She has a soft V-line jaw, delicate nose, rosebud lips, and big eyes. Her face is NOT long, but compact and delicate]. [자세: She is leaning gently against the narrow bar table near the window on the left. Her posture is relaxed and elegant, focusing on her upper body silhouette]. [행동: She is holding the handle of a steaming ceramic mug with both hands near her chest, framing her face. She looks directly at the camera with a soft, mesmerizing gaze and a gentle smile]. Environment & Lighting: [배경: It is a snowy night. The window is on the left. The window is covered with raindrops and condensation. Through the glass, blurred city lights and neon signs create colorful bokeh. The right side shows the warm, cozy vintage cafe interior with silhouettes of other customers]. Use [조명: Cinematic Night Lighting]. Soft, warm indoor tungsten lights illuminate her face, contrasting with the [분위기: cool blue tones of the rain outside. The steam from the mug and the rain on the glass create a romantic, sentimental, and cozy atmosphere]. [Tech & Style: Cinematic film still, Anamorphic Lens (Oval Bokeh), Shallow Depth of Field, 8K Photo, Wong Kar-wai Style Color Grading, 8K UHD, Intricate Details, Lifelike skin Texture, Photorealistic]";
export const goldenHourWindowFrontPrompt = "Framing & Composition: The image is framed as a [구도/앵글: Cinematic Medium Shot, Centered Composition]. The camera is positioned directly in front of her. Crucially, [전경: A wooden bar table surface is clearly visible across the bottom foreground of the image], grounding the subject. Subject & Pose: A hyper-realistic 8k photo of [대상: a beautiful Korean woman with a small, heart-shaped face]. [자세: She is sitting at the table, facing the camera directly. She is leaning slightly forward, resting her elbows comfortably on the wooden table surface. ONLY her head is turned to the left to look out the window]. [행동: She is holding a steaming ceramic mug with both hands, which are resting on or just above the table. She is gazing out the window at the scenery with a soft, gentle smile, enjoying the moment]. [외형: She has shoulder-length wavy brown hair glowing in the light and is wearing a black low-cut wrap dress. Her hourglass figure and feminine curves are visible]. Environment & Lighting: [배경: The window is on the left, and the background shows the deep, blurred vintage cafe interior with warm lights directly behind her]. Use [조명: Golden Hour Sunlight with Volumetric God-rays]. Warm sunlight streams from the left, creating [분위기: a halo effect on her hair and casting soft shadows on the table surface]. Tech & Style: Cinematic film still, Anamorphic Lens (Oval Bokeh), Shallow Depth of Field, 8K Photo, Wong Kar-wai Style Color Grading, 8K UHD, Intricate Details, Lifelike skin Texture, Photorealistic";
export const snowyWindowFrontPrompt = "Framing & Composition: The image is framed as a [구도/앵글: Cinematic Medium Shot, Centered Composition]. The camera is positioned directly in front of her. Crucially, [전경: A standard, sturdy wooden cafe table is positioned in the foreground between the camera and the subject (Not a bar counter)], grounding the subject. Subject & Pose: A hyper-realistic 8k photo of [대상: a beautiful Korean woman with a small, heart-shaped face]. [자세: Her body, shoulders, and chest are facing the camera directly. She is leaning slightly forward, resting her elbows comfortably on the wooden table surface. ONLY her head is turned to the left to look out the window]. [행동: She is holding a steaming ceramic mug with both hands, which are resting on the table. She is gazing at the snow outside with a soft, gentle smile, enjoying the moment]. [외형: She has shoulder-length wavy brown hair. She is wearing a tight-fitting white ribbed turtleneck sweater. She has hourglass figure, slim waist, feminine full curves, full and firm chest, healthy breast shape, proportional curves]. Environment & Lighting: [배경: It is a snowy night. A large glass window is on the left. Heavy snow is falling ONLY OUTSIDE the window. The interior is dry, warm, and cozy. The background shows the deep, blurred vintage cafe interior with warm lights]. Use [조명: Cinematic Night Lighting]. Soft, warm tungsten light illuminates her face from the cafe interior, contrasting with the [분위기: cool blue light from the snowy night outside. The steam from the mug rises clearly against the dark window]. Tech & Style: Cinematic film still, Anamorphic Lens (Oval Bokeh), Shallow Depth of Field, 8K Photo, Wong Kar-wai Style Color Grading, 8K UHD, Intricate Details, Lifelike skin Texture, Photorealistic";
export const survivorWhiteShirtPrompt = "[대상: a hardened female survivor, athletic hourglass figure, brown ponytail], [외형: face covered in heavy sweat and grime, realistic skin texture, mud stains, intense eyes, battle scars], [의상: dirty white v-neck t-shirt, worn cargo shorts, brown leather belt with drop-leg gun holster, combat boots, bandaged arms], [행동/자세: aiming a handgun forward, dynamic action pose, muscles tensed, heavy breathing], [표정/감정: fierce determination, desperate survival instinct], [배경: ], 8K UHD, CGI & VFX, Intricate Details, Insanely Detailed, Hyper-realistic face, Lifelike skin Texture, Unreal Engine 5, Octane Render, RAW-style photograph";
export const survivorVehiclePrompt = "Generate a hyper-realistic CGI masterpiece in the style of [감독/스타일: Neill Blomkamp's 'District 9', found-footage sci-fi style, Hyper-realistic textures]. The image is framed as a [구도/앵글: Cinematic wide shot from a distance (Front View)], showing the object speeding directly towards the camera. The Main Subject is [대상: a makeshift armored vehicle], which includes a character visible in the roof turret manning a heavy machine gun. The vehicle is [행동/자세: speeding rapidly down a dirt road, tearing through the terrain, and kicking up massive clouds of dust behind it]. The background depicts [배경: a gritty, sun-bleached shantytown with a towering alien mothership hovering ominously in the sky]. Use [조명: bright cinematic lighting] to emphasize the [분위기: chaotic sense of speed, intense, and gritty] atmosphere. The scene is captured with [카메라/렌즈: intense motion blur] to accentuate the rapid movement. Ensure the image showcases details of [세부 묘사: the makeshift armor textures, the dust clouds, and the looming alien ship]";
export const survivorScoutCapPrompt = "[대상: a wasteland scavenger scout, young adult female], [외형: wearing a worn baseball cap, loose hair strands framing face, freckles, piercing eyes, dirty face, lip cut], [의상: worn leather jacket over a hoodie, tactical cargo pants, heavy backpack, fingerless gloves, converse sneakers], [행동/자세: crouching low, observing surroundings, holding a hunting knife, stealthy posture], [표정/감정: cautious, fearful but brave, nervous tension], [배경: ], 8K UHD, CGI & VFX, Intricate Details, Insanely Detailed, Hyper-realistic face, Lifelike skin Texture, Unreal Engine 5, Octane Render, RAW-style photograph.";
export const christmasLivingRoomPrompt = "Create a hyper-realistic, wide-angle shot of a cozy modern living room at night during Christmas. The Image features [대상/공간: a modern living room scene] where [인물: a young girl wearing a white fleece hoodie] is wrapped in a [소품: red plaid blanket], sitting on a white sofa and holding a teddy bear, watching a large wall-mounted TV screen. In the center, [동물: a golden retriever dog] is sleeping peacefully on a grey rug. The TV screen displays [TV 내용: a high-quality 3D animated movie in Pixar/Disney style]. The scene on the screen features [캐릭터: a cute mouse wearing a Santa hat and a striped scarf, waving] standing in a [배경: snowy landscape with majestic mountains, pine trees, a full moon, and a cozy log cabin with warm lights]. To the left, [배경/창문: a large glass sliding door reveals a snowy night outside with a lit Christmas tree], adding to the festive atmosphere. Use [조명: warm ambient indoor lighting mixed with the glow from the TV screen] to create a [분위기: cozy, peaceful, and cinematic] mood. The scene is captured with a [카메라/렌즈: Sony A7R IV, 24mm wide lens], ensuring sharp focus on the room details while capturing the vibrant colors on the screen. Ensure insane details on the textures of the blanket, the dog's fur, and the 3D render quality on the TV screen";
export const baseAllInOnePrompt = "[대상: Trendy Korea-Pop idol], [외형: messy bun with loose strands framing the face, practical updo, hourglass figure, slim waist, feminine full curves, full and firm chest, healthy breast shape, proportional curves], [의상: tight ribbed black sweater, fabric stretching, plunging U-neckline, deep neckline, revealing decolletage, clothing straining against curves, tight fit, fabric tension, layered with a luxurious, plush faux fur jacket, featuring a wide, draped shawl collar, in an elegant dark brown, slightly oversized, dark blue jeans, black chunky boots], [행동/자세: softly posing towards the camera, both hands in pants pockets, looking left side], [표정/감정: soft eyes, lonely expression], [배경: street corner, single old streetlight as the sole light source, warm glow from the streetlight, standing on a wet asphalt street, puddles reflecting light], [분위기/환경: night time, dark, moonlit, cinematic night lighting, dramatic soft lighting], [기술: 8K UHD, Insanely Detailed, intricate details, full body shot, photorealistic], [필름 렌즈: Shot on Arriflex 35BL camera with vintage Cooke Speed Panchro 75mm lens, 16:9 aspect ratio]";
export const baseAllInOneCuaronPrompt = "[대상: Trendy Korea-Pop idol], [외형: messy bun with loose strands framing the face, practical updo, light dusting of snow on hair, wearing stylish thin-frame eyeglasses, hourglass figure, slim waist, feminine full curves, full and firm chest, healthy breast shape, proportional curves], [의상: tight ribbed black turtleneck sweater, revealing decolletage, clothing straining against curves, tight fit, fabric tension, layered with a luxurious, plush faux fur jacket, featuring a wide, draped shawl collar, in an elegant dark brown, slightly oversized, snow-covered jacket collar, light dusting of snow on shoulders, sleek black leather pants, tight-fitting, black chunky boots, thick, chunky knit cashmere scarf, loosely wrapped around neck, in a soft cream white, with a light dusting of snow, wearing a black chunky knit beanie, with a light dusting of snow], [행동/자세: softly posing towards the camera, both hands in jacket pockets, looking left side], [표정/감정: soft eyes, lonely expression], [배경: street corner, single old streetlight as the sole light source, warm glow from the streetlight, standing on a snow-covered asphalt street, icy patches reflecting light], [분위기/환경: cold winter night, deep night, dark, moonlit, cinematic night lighting, dramatic soft lighting, softly falling snow, visible snowflakes], [기술: 8K UHD, Insanely Detailed, intricate details, full body shot, photorealistic], [필름 렌즈: Shot on Arriflex 35BL camera with vintage Cooke Speed Panchro 75mm lens, 16:9 aspect ratio], [감독 스타일: In the visceral, immersive long-take style of Alfonso Cuarón]";

export const outpaintAutumnParkPrompt = `High resolution, 8k.

[장면 설정]: Two charming young women are engaged in conversation as they stroll through a vibrant autumn park.

[캐릭터 1 (베이스 이미지 참조)]

[얼굴/표정]: A charming young woman, smiling, using --cref for the Base image character.

[헤어스타일]: with her hair in a neat bun.

[의상]: wearing a stylish beige trench coat over a fitted knit top and dark jeans.

[행동]: walking alongside.


[캐릭터 2 (참조 이미지 참조)]

[얼굴/표정]: another elegant young woman, making eye contact and talking, using --cref for the reference image character.

[헤어스타일]: with long, wavy hair.

[의상]: wearing a chic deep burgundy wool coat, a soft gray cashmere scarf, and ankle boots.

[행동]: holding a takeaway coffee cup.

[배경]: with abundant golden, orange, and red leaves covering the ground and falling gently from the trees.

[조명]: The sunlight is warm and dappled.

[분위기]: creating a cozy fall atmosphere.

[카메라/렌즈]: cinematic wide shot, shallow depth of field, 85mm lens, bokeh effect.

[스타일/감독]: photorealistic, fine art photography, directed by Wes Anderson.

Fill the missing background to match the original image seamlessly.`;

export const outpaintCafeConversationPrompt = `High resolution, 8k.

[장면 설정] Two charming young women are sitting opposite each other at a cafe table, engaged in a lively conversation and drinking coffee.

[캐릭터 1 (베이스 이미지 참조)]

[얼굴/표정] A charming young woman, smiling, using --cref for the Base image character.
[헤어스타일] with her hair in a neat bun.
[의상] wearing a ribbed v-neck sweater.
[행동] sitting opposite.
[캐릭터 2 (참조 이미지 참조)]

[얼굴/표정] another elegant young woman, making eye contact and talking, using --cref for the reference image character.
[헤어스타일] with long, wavy hair.
[의상] wearing a stylish black dress.
[행동] holding a coffee cup.
[배경] The cafe has warm, inviting lighting and a cozy atmosphere.

[조명] [따뜻하고 아늑한 조명]

[분위기] [아늑한 카페 분위기]

[카메라/렌즈] [예: medium shot, eye-level, shallow depth of field]

[스타일/감독] photorealistic, cozy cafe photography, directed in the style of Richard Linklater.

Fill the missing background to match the original image seamlessly.`;

export const pojangmachaPrompt = "in the intense, psychological character-driven style of Lynne Ramsay, sensory details, tight framing, shallow focus, atmospheric tension. Shot on Blackmagic Pocket Cinema Camera 4K with Panasonic Leica 12-60mm f/2.8-4.0, photorealistic, a trendy K-Pop idol, flawless makeup, stage outfit, charismatic expression, hourglass figure, slim waist, feminine curves, toned physique, glamorous fit, elegant silhouette, build perm hairstyle, medium length hair with soft C-curls and S-curls, feminine volume, natural waves, wearing a tight ribbed knit sweater, fabric stretching, bustling crowd in background, detailed background characters, diverse crowd, sharp focus on background faces, Korean pojangmacha (street food stall / tent bar) and drinking alley street, glowing red lanterns, steam rising from food stalls, neon signs, lonely but warm atmosphere, city night, night time, dark, moonlit, cinematic night lighting, looking up at the sky, head tilted back, hopeful or contemplative expression, hands in pockets, cool and casual attitude, standing naturally, 8K UHD, insanely detailed, hyper-realistic, 8k resolution, highly detailed, photorealistic, intricate details, complex patterns, finely crafted, high fidelity, sharp focus, crisp details, no blur, high definition, teal and orange color grading, cinematic color palette, complementary colors, matte finish, non-reflective surface, soft texture, dry look, moonlight, flickering streetlights, dramatic soft lighting, full shot";
