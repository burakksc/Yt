import { SmokingShort, SM_FRAMES, WhatIfSpinShort, SP_FRAMES, WhatIfRingsShort, RG_FRAMES } from "./videos/gizem/ScienceToon";
import { JeansShort, JE_FRAMES, HippodromeShort, HI_FRAMES, HookahShort, HK_FRAMES, NightingaleShort, FN_FRAMES, SwissDefenseShort, SD_FRAMES, RussiaBunkersShort, RB_FRAMES, DollyShort, DO_FRAMES } from "./videos/gizem/StoriesPack";
import { SaltWordsShort, SW_FRAMES, LeftRightShort, LR_FRAMES, TiramisuShort, TI_FRAMES } from "./videos/gizem/WordsPack";
import { WhatIfOceansShort, OC_FRAMES, BodyLimitsShort, BL_FRAMES, EyeTransplantShort, EY_FRAMES, ToothFillingShort, TF_FRAMES, TurkishCoffeeShort, TC_FRAMES, ChipsShort, CH_FRAMES } from "./videos/gizem/ToonPack";
import { SurvivalSnowToon, SurvivalThreeToon, SurvivalSignalToon } from "./videos/gizem/SurvivalToon";
import { SurvivalSnowShort, SNOW_FRAMES, SurvivalThreeShort, THREE_FRAMES, SurvivalSignalShort, SIG_FRAMES } from "./videos/gizem/SurvivalPhoto";
import { Composition, Still } from "remotion";
import { TitleCard } from "./components/TitleCard";
import {
  Eksi100,
  EKSI100_DURATION,
  EKSI100_EN_SECS,
  EKSI100_FPS,
} from "./videos/eksi-100";
import { Eksi100Hikaye } from "./videos/eksi-100-hikaye";
import { CozyAlley, LOOP_FPS, LOOP_FRAMES } from "./videos/cozy-alley";
import { SlingVideo } from "./videos/sling";
import { BebekSling } from "./videos/bebek-sling";
import { EsnekSargi } from "./videos/esnek-sargi";
import { Test3D } from "./videos/test-3d";
import { Avatar } from "./videos/brand/Avatar";
import { IstanbulAlti, IstanbulAltiTR } from "./videos/istanbul-alti";
import { KarTanesiShort } from "./videos/kar-tanesi";
import { AtgIkamet } from "./videos/atg-ikamet";
import { RusyaKoylerEN } from "./videos/rusya-koyler";
import { BranEN } from "./videos/bran";
import { CozyRoom, ROOM_FPS, ROOM_FRAMES } from "./videos/cozy-room";
import { CozyLakeB, LAKE_FPS, LAKE_FRAMES } from "./videos/cozy-lake";
import { StovePreview, STOVE_FRAMES } from "./videos/cozy-river/StovePreview";
import { PitPreview, PIT_FRAMES } from "./videos/cozy-river/PitPreview";
import { CozyRiverN } from "./videos/cozy-river/CozyPit";
import { CozyCabin } from "./videos/cozy-cabin/CozyCabin";
import { CozyRoof, ROOF_LOOP } from "./videos/cozy-roof/CozyRoof";
import { SnakeLineShort, SNAKE_FRAMES, SNAKE_FPS } from "./videos/gizem/SnakeLine";
import { CircleLineShort, CIRCLE_FRAMES, CIRCLE_FPS } from "./videos/gizem/CircleLine";
import { DbCooperShort, DBC_FRAMES } from "./videos/gizem/DbCooperLine";
import { DbCooperAnimShort } from "./videos/gizem/DbCooperAnim";
import { GobekliAnimShort, GOB_FRAMES } from "./videos/gizem/GobekliAnim";
import { RendleshamAnimShort } from "./videos/gizem/RendleshamAnim";
import { ProverbsAnimShort, PRV_FRAMES } from "./videos/gizem/ProverbsAnim";
import { InternetAnimShort, NET_FRAMES } from "./videos/gizem/InternetAnim";
import { CablesAnimShort, CAB_FRAMES } from "./videos/gizem/CablesAnim";
import { SelestatAnimShort, SEL_FRAMES } from "./videos/gizem/SelestatAnim";
import { ChristkindAnimShort, CK_FRAMES } from "./videos/gizem/ChristkindAnim";
import { CharroAnimShort, CHA_FRAMES } from "./videos/gizem/CharroAnim";
import { NemoAnimShort, NEMO_FRAMES } from "./videos/gizem/NemoAnim";
import { EarthStopAnimShort, ES_FRAMES } from "./videos/gizem/EarthStopAnim";
import { IphoneAnimShort, IP_FRAMES } from "./videos/gizem/IphoneAnim";
import { WhatIfMoonShort, WM_FRAMES } from "./videos/gizem/WhatIfMoon";
import { WhatIfSunShort, WS_FRAMES } from "./videos/gizem/WhatIfSun";
import { WhatIfTunnelShort, WT_FRAMES } from "./videos/gizem/WhatIfTunnel";
import { BaychimoShort, BAY_FRAMES } from "./videos/gizem/BaychimoLine";
import { BaychimoMixShort } from "./videos/gizem/BaychimoMix";
import { BenningtonShort, BEN_FRAMES } from "./videos/gizem/BenningtonLine";
import { RendleshamShort, REN_FRAMES } from "./videos/gizem/RendleshamLine";
import { BaychimoGradShort, BAYG_FRAMES } from "./videos/gizem/BaychimoGrad";
import { StyleDemoParallax, StyleDemoStock, StyleDemoVector, DEMO_FRAMES } from "./videos/gizem/StyleDemos";
import { FirePreview, PREV_FRAMES } from "./videos/cozy-river/FirePreview";
import { CozyRiverH, CozyRiverK, RIVER_FPS, RIVER_FRAMES } from "./videos/cozy-river";
import { BRAN_FPS, BRAN_FRAMES } from "./videos/bran/story";
import { RU_FPS, RU_FRAMES } from "./videos/rusya-koyler/story";
import { ATG_FPS, ATG_FRAMES } from "./videos/atg-ikamet/timeline";
import {
  CikolataEN,
  CikolataEN3D,
  CikolataTR,
  CikolataTR3D,
} from "./videos/cikolata";
import { CIK_EN } from "./videos/cikolata/story_en";
import { CIK_TR } from "./videos/cikolata/story_tr";
import { CIK_FPS, cikFrames } from "./videos/cikolata/types";
import {
  KAR_FPS,
  KAR_FRAMES,
  KAR_STORY_EN,
  karFrames,
} from "./videos/kar-tanesi/story";
import { ALTI_FRAMES_TR } from "./videos/istanbul-alti/story_tr";
import {
  IstanbulAltiShortEN,
  IstanbulAltiShortTR,
} from "./videos/istanbul-alti/short";
import { ALTI_SHORT_EN_FRAMES } from "./videos/istanbul-alti/story_short_en";
import { ALTI_SHORT_FRAMES } from "./videos/istanbul-alti/story_short";
import { CozyFireplace, FIRE_FPS, FIRE_LOOP } from "./videos/cozy-fireplace";
import { ALTI_FPS, ALTI_FRAMES } from "./videos/istanbul-alti/story";
import { SARGI_FPS, SARGI_FRAMES } from "./videos/esnek-sargi/story";
import { BEBEK_FPS, BEBEK_FRAMES } from "./videos/bebek-sling/story";
import { SLING_FPS, SLING_FRAMES } from "./videos/sling/story";
import { STORY_FPS, STORY_FRAMES } from "./videos/eksi-100-hikaye/story";
import { RusyaGizliEN } from "./videos/rusya-gizli";
import { GizemShort } from "./videos/gizem";
import { gzFrames } from "./videos/gizem/stories";
import { GZ_FPS, GZ_FRAMES } from "./videos/rusya-gizli/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="StovePreview" component={StovePreview} durationInFrames={STOVE_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="PitPreview" component={PitPreview} durationInFrames={PIT_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="SnakeLine" component={SnakeLineShort} durationInFrames={SNAKE_FRAMES} fps={SNAKE_FPS} width={1080} height={1920} />
      <Composition id="CircleLine" component={CircleLineShort} durationInFrames={CIRCLE_FRAMES} fps={CIRCLE_FPS} width={1080} height={1920} />
      <Composition id="DbCooperLine" component={DbCooperShort} durationInFrames={DBC_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RendleshamAnim" component={RendleshamAnimShort} durationInFrames={REN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Smoking" component={SmokingShort} durationInFrames={SM_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WhatIfSpin" component={WhatIfSpinShort} durationInFrames={SP_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WhatIfRings" component={WhatIfRingsShort} durationInFrames={RG_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Jeans" component={JeansShort} durationInFrames={JE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Hippodrome" component={HippodromeShort} durationInFrames={HI_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Hookah" component={HookahShort} durationInFrames={HK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Nightingale" component={NightingaleShort} durationInFrames={FN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SwissDefense" component={SwissDefenseShort} durationInFrames={SD_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RussiaBunkers" component={RussiaBunkersShort} durationInFrames={RB_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Dolly" component={DollyShort} durationInFrames={DO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SaltWords" component={SaltWordsShort} durationInFrames={SW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="LeftRight" component={LeftRightShort} durationInFrames={LR_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Tiramisu" component={TiramisuShort} durationInFrames={TI_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WhatIfOceans" component={WhatIfOceansShort} durationInFrames={OC_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BodyLimits" component={BodyLimitsShort} durationInFrames={BL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EyeTransplant" component={EyeTransplantShort} durationInFrames={EY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ToothFilling" component={ToothFillingShort} durationInFrames={TF_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="TurkishCoffee" component={TurkishCoffeeShort} durationInFrames={TC_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Chips" component={ChipsShort} durationInFrames={CH_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SurvivalSnowToon" component={SurvivalSnowToon} durationInFrames={SNOW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SurvivalThreeToon" component={SurvivalThreeToon} durationInFrames={THREE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SurvivalSignalToon" component={SurvivalSignalToon} durationInFrames={SIG_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SurvivalSnow" component={SurvivalSnowShort} durationInFrames={SNOW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SurvivalThree" component={SurvivalThreeShort} durationInFrames={THREE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SurvivalSignal" component={SurvivalSignalShort} durationInFrames={SIG_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WhatIfTunnel" component={WhatIfTunnelShort} durationInFrames={WT_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WhatIfSun" component={WhatIfSunShort} durationInFrames={WS_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="WhatIfMoon" component={WhatIfMoonShort} durationInFrames={WM_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="IphoneAnim" component={IphoneAnimShort} durationInFrames={IP_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="EarthStopAnim" component={EarthStopAnimShort} durationInFrames={ES_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="NemoAnim" component={NemoAnimShort} durationInFrames={NEMO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CharroAnim" component={CharroAnimShort} durationInFrames={CHA_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="SelestatAnim" component={SelestatAnimShort} durationInFrames={SEL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ChristkindAnim" component={ChristkindAnimShort} durationInFrames={CK_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CablesAnim" component={CablesAnimShort} durationInFrames={CAB_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="InternetAnim" component={InternetAnimShort} durationInFrames={NET_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="ProverbsAnim" component={ProverbsAnimShort} durationInFrames={PRV_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="GobekliAnim" component={GobekliAnimShort} durationInFrames={GOB_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="DbCooperAnim" component={DbCooperAnimShort} durationInFrames={DBC_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BaychimoLine" component={BaychimoShort} durationInFrames={BAY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BaychimoMix" component={BaychimoMixShort} durationInFrames={BAY_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BenningtonLine" component={BenningtonShort} durationInFrames={BEN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RendleshamLine" component={RendleshamShort} durationInFrames={REN_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="BaychimoGrad" component={BaychimoGradShort} durationInFrames={BAYG_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="StyleDemoParallax" component={StyleDemoParallax} durationInFrames={DEMO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="StyleDemoVector" component={StyleDemoVector} durationInFrames={DEMO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="StyleDemoStock" component={StyleDemoStock} durationInFrames={DEMO_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="CozyRoof" component={CozyRoof} durationInFrames={ROOF_LOOP} fps={30} width={1920} height={1080} />
      <Composition id="CozyRoof4K" component={CozyRoof} durationInFrames={ROOF_LOOP} fps={30} width={3840} height={2160} defaultProps={{ plate: "cozy-roof/roof_plate_4k.jpg" }} />
      <Composition id="CozyCabin44" component={CozyCabin} durationInFrames={600} fps={30} width={1920} height={1080} />
      <Composition id="CozyRiverN" component={CozyRiverN} durationInFrames={600} fps={30} width={1920} height={1080} />
      <Composition id="FirePreview" component={FirePreview} durationInFrames={PREV_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="CozyRiverH" component={CozyRiverH} durationInFrames={RIVER_FRAMES} fps={RIVER_FPS} width={1920} height={1080} />
      <Composition id="CozyRiverK" component={CozyRiverK} durationInFrames={RIVER_FRAMES} fps={RIVER_FPS} width={1920} height={1080} />
      <Composition
        id="CozyLakeB"
        component={CozyLakeB}
        durationInFrames={LAKE_FRAMES}
        fps={LAKE_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="YouTubeIntro"
        component={TitleCard}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Video Başlığı",
          subtitle: "Alt başlık / hook cümlesi",
          accent: "#ff3b30",
          background: "#0b0b0f",
        }}
      />
      <Composition
        id="ShortsHook"
        component={TitleCard}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          title: "Bunu biliyor muydun?",
          subtitle: "3 saniyede hook",
          accent: "#ffcc00",
          background: "#111111",
        }}
      />
      <Composition
        id="Eksi100"
        component={Eksi100}
        durationInFrames={EKSI100_DURATION}
        fps={EKSI100_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          title: "-100°C'DE",
          subtitle: "NELER OLUR?",
          captions: [
            {
              badge: "SICAKLIK DÜŞÜYOR",
              text: "Dünya -100°C olsaydı ne olurdu?",
            },
            {
              badge: "1 · İNSAN",
              text: "Açıktaki cilt saniyeler içinde donar. Dakikalar içinde hipotermi başlar.",
            },
            {
              badge: "2 · SU",
              text: "Borular patlar, göller ve denizler katılaşır.",
            },
            {
              badge: "3 · ELEKTRONİK",
              text: "Piller çöker, telefonlar ve bilgisayarlar kapanır.",
            },
            {
              badge: "4 · ARAÇLAR",
              text: "Yağ koyulaşır, yakıt jelleşir, lastikler kırılganlaşır.",
            },
            {
              badge: "5 · ELEKTRİK",
              text: "Kablolar kopar, şehir karanlığa gömülür.",
            },
            {
              badge: "6 · YAPILAR",
              text: "Beton ve çelik çatlar, binalar zarar görür.",
            },
            { badge: "7 · DOĞA", text: "Bitkiler ölür, tarım biter." },
            {
              badge: "8 · HAVA",
              text: "Nefesin çıkar çıkmaz buz kristallerine dönüşür.",
            },
            { badge: "SON", text: 'Takip et, bir sonraki "ne olurdu?" için.' },
          ],
        }}
      />
      <Composition
        id="Eksi100EN"
        component={Eksi100}
        durationInFrames={Math.round(
          EKSI100_EN_SECS.reduce((a, b) => a + b, 0) * EKSI100_FPS,
        )}
        fps={EKSI100_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          lang: "en" as const,
          title: "AT -100°C",
          subtitle: "WHAT HAPPENS?",
          captions: [
            {
              badge: "TEMPERATURE DROPPING",
              text: "What if the whole world dropped to minus 100 degrees Celsius?",
            },
            {
              badge: "1 · HUMANS",
              text: "Exposed skin freezes in seconds. Hypothermia sets in within minutes.",
            },
            {
              badge: "2 · WATER",
              text: "Pipes burst, and lakes freeze solid.",
            },
            {
              badge: "3 · ELECTRONICS",
              text: "Batteries die. Phones and computers shut down.",
            },
            {
              badge: "4 · VEHICLES",
              text: "Oil turns thick, diesel gels, and tires turn brittle.",
            },
            {
              badge: "5 · POWER",
              text: "Power lines snap, and cities go dark.",
            },
            {
              badge: "6 · BUILDINGS",
              text: "Concrete and steel crack, and buildings get damaged.",
            },
            {
              badge: "7 · NATURE",
              text: "Plants die, and farming comes to an end.",
            },
            {
              badge: "8 · AIR",
              text: "Your breath turns into ice crystals the moment you exhale.",
            },
            {
              badge: "THE END",
              text: "The coldest ever recorded is minus 89 degrees, in Antarctica. Minus 100? Never measured. Follow for more.",
            },
          ],
        }}
      />
      <Composition
        id="Eksi100Hikaye"
        component={Eksi100Hikaye}
        durationInFrames={STORY_FRAMES}
        fps={STORY_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          hookTop: "-100°C",
          hookBottom: "KAÇ SAAT DAYANIRSIN?",
        }}
      />
      <Composition
        id="CozyAlleyLoop"
        component={CozyAlley}
        durationInFrames={LOOP_FRAMES}
        fps={LOOP_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="SlingBaglama"
        component={SlingVideo}
        durationInFrames={SLING_FRAMES}
        fps={SLING_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BebekSling"
        component={BebekSling}
        durationInFrames={BEBEK_FRAMES}
        fps={BEBEK_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="EsnekSargi"
        component={EsnekSargi}
        durationInFrames={SARGI_FRAMES}
        fps={SARGI_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Test3D"
        component={Test3D}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="AvatarNight"
        component={Avatar}
        width={800}
        height={800}
        defaultProps={{ variant: "night" as const }}
      />
      <Still
        id="AvatarWarm"
        component={Avatar}
        width={800}
        height={800}
        defaultProps={{ variant: "warm" as const }}
      />
      <Still
        id="AvatarMonogram"
        component={Avatar}
        width={800}
        height={800}
        defaultProps={{ variant: "monogram" as const }}
      />
      <Composition
        id="IstanbulAlti"
        component={IstanbulAlti}
        durationInFrames={ALTI_FRAMES}
        fps={ALTI_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="CozyNoel"
        component={CozyRoom}
        durationInFrames={ROOM_FRAMES}
        fps={ROOM_FPS}
        width={1920}
        height={1080}
        defaultProps={{ scene: "noel" }}
      />
      <Composition
        id="CozyNycB"
        component={CozyRoom}
        durationInFrames={ROOM_FRAMES}
        fps={ROOM_FPS}
        width={1920}
        height={1080}
        defaultProps={{ scene: "nycB" }}
      />
      <Composition
        id="CozyNycF"
        component={CozyRoom}
        durationInFrames={ROOM_FRAMES}
        fps={ROOM_FPS}
        width={1920}
        height={1080}
        defaultProps={{ scene: "nycF" }}
      />
      <Composition
        id="BranEN"
        component={BranEN}
        durationInFrames={BRAN_FRAMES}
        fps={BRAN_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemVoyager"
        component={GizemShort}
        defaultProps={{ slug: "voyager" }}
        durationInFrames={gzFrames("voyager")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemResin"
        component={GizemShort}
        defaultProps={{ slug: "resin" }}
        durationInFrames={gzFrames("resin")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemEngine"
        component={GizemShort}
        defaultProps={{ slug: "engine" }}
        durationInFrames={gzFrames("engine")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemYonaguni"
        component={GizemShort}
        defaultProps={{ slug: "yonaguni" }}
        durationInFrames={gzFrames("yonaguni")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemOil"
        component={GizemShort}
        defaultProps={{ slug: "oil" }}
        durationInFrames={gzFrames("oil")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemSvalbard"
        component={GizemShort}
        defaultProps={{ slug: "svalbard" }}
        durationInFrames={gzFrames("svalbard")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemAntikythera"
        component={GizemShort}
        defaultProps={{ slug: "antikythera" }}
        durationInFrames={gzFrames("antikythera")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemBaalbek"
        component={GizemShort}
        defaultProps={{ slug: "baalbek" }}
        durationInFrames={gzFrames("baalbek")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemYamantau"
        component={GizemShort}
        defaultProps={{ slug: "yamantau" }}
        durationInFrames={gzFrames("yamantau")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemSentinel"
        component={GizemShort}
        defaultProps={{ slug: "sentinel" }}
        durationInFrames={gzFrames("sentinel")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemSnakeIsland"
        component={GizemShort}
        defaultProps={{ slug: "snakeisland" }}
        durationInFrames={gzFrames("snakeisland")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemStardust"
        component={GizemShort}
        defaultProps={{ slug: "stardust" }}
        durationInFrames={gzFrames("stardust")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemMetro2"
        component={GizemShort}
        defaultProps={{ slug: "metro2" }}
        durationInFrames={gzFrames("metro2")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemBermuda"
        component={GizemShort}
        defaultProps={{ slug: "bermuda" }}
        durationInFrames={gzFrames("bermuda")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemDerinkuyu"
        component={GizemShort}
        defaultProps={{ slug: "derinkuyu" }}
        durationInFrames={gzFrames("derinkuyu")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemDay1900"
        component={GizemShort}
        defaultProps={{ slug: "day1900" }}
        durationInFrames={gzFrames("day1900")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemKnockerUp"
        component={GizemShort}
        defaultProps={{ slug: "knockerup" }}
        durationInFrames={gzFrames("knockerup")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemFlannan"
        component={GizemShort}
        defaultProps={{ slug: "flannan" }}
        durationInFrames={gzFrames("flannan")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemMaryCeleste"
        component={GizemShort}
        defaultProps={{ slug: "maryceleste" }}
        durationInFrames={gzFrames("maryceleste")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemLector"
        component={GizemShort}
        defaultProps={{ slug: "lector" }}
        durationInFrames={gzFrames("lector")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemHumanComputers"
        component={GizemShort}
        defaultProps={{ slug: "humancomputers" }}
        durationInFrames={gzFrames("humancomputers")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemChocolate"
        component={GizemShort}
        defaultProps={{ slug: "chocolate" }}
        durationInFrames={gzFrames("chocolate")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemRussia"
        component={GizemShort}
        defaultProps={{ slug: "russia" }}
        durationInFrames={gzFrames("russia")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemLokum"
        component={GizemShort}
        defaultProps={{ slug: "lokum" }}
        durationInFrames={gzFrames("lokum")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemNaica"
        component={GizemShort}
        defaultProps={{ slug: "naica" }}
        durationInFrames={gzFrames("naica")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemPompeii"
        component={GizemShort}
        defaultProps={{ slug: "pompeii" }}
        durationInFrames={gzFrames("pompeii")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemGta"
        component={GizemShort}
        defaultProps={{ slug: "gta" }}
        durationInFrames={gzFrames("gta")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemPilates"
        component={GizemShort}
        defaultProps={{ slug: "pilates" }}
        durationInFrames={gzFrames("pilates")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemXmastree"
        component={GizemShort}
        defaultProps={{ slug: "xmastree" }}
        durationInFrames={gzFrames("xmastree")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemKtLightning"
        component={GizemShort}
        defaultProps={{ slug: "kt_lightning" }}
        durationInFrames={gzFrames("kt_lightning")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemKtHoney"
        component={GizemShort}
        defaultProps={{ slug: "kt_honey" }}
        durationInFrames={gzFrames("kt_honey")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemKtYawn"
        component={GizemShort}
        defaultProps={{ slug: "kt_yawn" }}
        durationInFrames={gzFrames("kt_yawn")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemKtExpiry"
        component={GizemShort}
        defaultProps={{ slug: "kt_expiry" }}
        durationInFrames={gzFrames("kt_expiry")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemUnsolvedDance"
        component={GizemShort}
        defaultProps={{ slug: "unsolved_dance" }}
        durationInFrames={gzFrames("unsolved_dance")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemIndDabba"
        component={GizemShort}
        defaultProps={{ slug: "ind_dabba" }}
        durationInFrames={gzFrames("ind_dabba")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemBabyBeat"
        component={GizemShort}
        defaultProps={{ slug: "baby_beat" }}
        durationInFrames={gzFrames("baby_beat")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemOldestXmas"
        component={GizemShort}
        defaultProps={{ slug: "oldest_xmas_market" }}
        durationInFrames={gzFrames("oldest_xmas_market")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemDyatlov"
        component={GizemShort}
        defaultProps={{ slug: "dyatlov" }}
        durationInFrames={gzFrames("dyatlov")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemIsdal"
        component={GizemShort}
        defaultProps={{ slug: "isdal_woman" }}
        durationInFrames={gzFrames("isdal_woman")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemGameReal"
        component={GizemShort}
        defaultProps={{ slug: "game_realism" }}
        durationInFrames={gzFrames("game_realism")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemWoolpit"
        component={GizemShort}
        defaultProps={{ slug: "woolpit" }}
        durationInFrames={gzFrames("woolpit")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemMaxHeadroom"
        component={GizemShort}
        defaultProps={{ slug: "max_headroom" }}
        durationInFrames={gzFrames("max_headroom")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemKasparHauser"
        component={GizemShort}
        defaultProps={{ slug: "kaspar_hauser" }}
        durationInFrames={gzFrames("kaspar_hauser")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemSurvivalSnake"
        component={GizemShort}
        defaultProps={{ slug: "survival_snake" }}
        durationInFrames={gzFrames("survival_snake")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemSurvivalMoss"
        component={GizemShort}
        defaultProps={{ slug: "survival_moss" }}
        durationInFrames={gzFrames("survival_moss")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemSurvivalGround"
        component={GizemShort}
        defaultProps={{ slug: "survival_ground" }}
        durationInFrames={gzFrames("survival_ground")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemSurvivalStay"
        component={GizemShort}
        defaultProps={{ slug: "survival_stay" }}
        durationInFrames={gzFrames("survival_stay")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemGatesOfHell"
        component={GizemShort}
        defaultProps={{ slug: "gates_of_hell" }}
        durationInFrames={gzFrames("gates_of_hell")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemBloop"
        component={GizemShort}
        defaultProps={{ slug: "bloop" }}
        durationInFrames={gzFrames("bloop")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemTaos"
        component={GizemShort}
        defaultProps={{ slug: "taos" }}
        durationInFrames={gzFrames("taos")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemWow"
        component={GizemShort}
        defaultProps={{ slug: "wow" }}
        durationInFrames={gzFrames("wow")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GizemVoynich"
        component={GizemShort}
        defaultProps={{ slug: "voynich" }}
        durationInFrames={gzFrames("voynich")}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RusyaGizliEN"
        component={RusyaGizliEN}
        durationInFrames={GZ_FRAMES}
        fps={GZ_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="RusyaKoylerEN"
        component={RusyaKoylerEN}
        durationInFrames={RU_FRAMES}
        fps={RU_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="AtgIkamet"
        component={AtgIkamet}
        durationInFrames={ATG_FRAMES}
        fps={ATG_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="CikolataEN3D"
        component={CikolataEN3D}
        durationInFrames={cikFrames(CIK_EN)}
        fps={CIK_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="CikolataTR3D"
        component={CikolataTR3D}
        durationInFrames={cikFrames(CIK_TR)}
        fps={CIK_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="CikolataEN"
        component={CikolataEN}
        durationInFrames={cikFrames(CIK_EN)}
        fps={CIK_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="CikolataTR"
        component={CikolataTR}
        durationInFrames={cikFrames(CIK_TR)}
        fps={CIK_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KarTanesiShort"
        component={KarTanesiShort}
        durationInFrames={KAR_FRAMES}
        fps={KAR_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="KarTanesiShortEN"
        component={KarTanesiShort}
        durationInFrames={karFrames(KAR_STORY_EN)}
        fps={KAR_FPS}
        width={1080}
        height={1920}
        defaultProps={{ lang: "en" as const }}
      />
      <Composition
        id="IstanbulAltiShortEN"
        component={IstanbulAltiShortEN}
        durationInFrames={ALTI_SHORT_EN_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="IstanbulAltiShortTR"
        component={IstanbulAltiShortTR}
        durationInFrames={ALTI_SHORT_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="IstanbulAltiTR"
        component={IstanbulAltiTR}
        durationInFrames={ALTI_FRAMES_TR}
        fps={ALTI_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="CozyFireplaceLoop"
        component={CozyFireplace}
        durationInFrames={FIRE_LOOP}
        fps={FIRE_FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
