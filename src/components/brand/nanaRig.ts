import type { NanaPose } from "./artwork";

/**
 * "Esqueleto" de cada pose da Nana, em coordenadas da página do PDF do manual
 * (as mesmas do viewBox). Cada parte é recortada do corpo por um polígono e gira
 * em volta do próprio pivô.
 *
 * Cada parte é um objeto separado, desenhado ATRÁS do corpo. A base dela começa
 * dentro do corpo e fica escondida por ele, então a articulação não aparece.
 * - poly: área que sai do corpo parado. Na fenda entre cabeça e braço começa na
 *   própria articulação; do lado da axila recua um pouco, deixando uma faixa do
 *   corpo na frente para cobrir a base da parte;
 * - grab: área copiada para a parte que se move. Entra fundo no corpo.
 * - accessory: índices dos subcaminhos que não são corpo (balão "!", "?", linhas
 *   de movimento). São desenhados e animados à parte.
 * - eyes: subcaminhos dos olhos abertos, usados para piscar.
 */
export type Pt = [number, number];
export interface RigPart { pivot: Pt; poly: Pt[]; grab: Pt[] }
export interface Rig {
  tail?: RigPart;
  arm?: RigPart;
  arm2?: RigPart;
  accessory?: number[];
  accessoryPivot?: Pt;
  /** Remove o acessório do desenho (ex.: linhas de movimento que competem com a cauda). */
  accessoryHidden?: boolean;
  eyes?: { index: number; center: Pt }[];
}

export const rigs: Record<NanaPose, Rig> = {
  acenando: {
    tail: {
      // Cauda inteira, até onde ela entra no corpo; o pivô fica nesse ponto de entrada.
      pivot: [305, 655],
      poly: [[30, 270], [300, 270], [295, 330], [290, 400], [245, 436], [238, 470], [226, 500], [226, 551], [244, 585], [250, 610], [300, 628], [311, 631], [325, 692], [325, 710], [40, 710]],
      grab: [[30, 270], [300, 270], [295, 330], [290, 400], [245, 436], [238, 470], [226, 500], [226, 551], [244, 585], [250, 610], [300, 628], [330, 628], [360, 640], [360, 710], [40, 710]],
    },
    arm: {
      // Borda interna segue a borda da cabeça: a fenda inteira vai junto com o braço.
      pivot: [596, 427],
      poly: [[576, 378], [602, 364], [612, 335], [614, 240], [760, 240], [760, 490], [632, 478]],
      grab: [[570, 392], [602, 364], [612, 335], [614, 240], [760, 240], [760, 490], [600, 505], [560, 470]],
    },
  },
  apontando: {
    tail: {
      // Cauda inteira, até onde ela entra no corpo; o pivô fica nesse ponto de entrada.
      pivot: [255, 1480],
      poly: [[10, 1110], [235, 1110], [238, 1180], [232, 1250], [210, 1300], [205, 1350], [207, 1400], [216, 1440], [240, 1452], [256, 1458], [270, 1506], [270, 1530], [20, 1530]],
      grab: [[10, 1110], [235, 1110], [238, 1180], [232, 1250], [210, 1300], [205, 1350], [207, 1400], [216, 1440], [240, 1452], [262, 1458], [300, 1465], [300, 1530], [20, 1530]],
    },
    arm: {
      pivot: [548, 1254],
      poly: [[529, 1200], [578, 1180], [770, 1170], [770, 1320], [584, 1305]],
      grab: [[515, 1205], [560, 1180], [770, 1170], [770, 1320], [555, 1320], [520, 1290]],
    },
  },
  alerta: {
    tail: {
      // Cauda inteira, até onde ela entra no corpo; o pivô fica nesse ponto de entrada.
      pivot: [1758, 660],
      poly: [[1520, 280], [1740, 280], [1748, 340], [1750, 400], [1730, 450], [1705, 500], [1695, 550], [1700, 600], [1730, 632], [1760, 641], [1772, 692], [1772, 725], [1530, 725]],
      grab: [[1520, 280], [1740, 280], [1748, 340], [1750, 400], [1730, 450], [1705, 500], [1695, 550], [1700, 600], [1730, 632], [1765, 641], [1800, 648], [1800, 725], [1530, 725]],
    },
    arm: {
      pivot: [2053, 442],
      poly: [[2027, 385], [2052, 374], [2075, 345], [2078, 285], [2230, 285], [2230, 510], [2095, 500]],
      grab: [[2012, 395], [2052, 374], [2075, 345], [2078, 285], [2230, 285], [2230, 510], [2065, 520], [2020, 480]],
    },
    accessory: [1, 2, 3],
    accessoryPivot: [2092, 262],
  },
  comemorando: {
    arm: {
      pivot: [1836, 1255],
      poly: [[1715, 1040], [1845, 1040], [1840, 1080], [1830, 1130], [1836, 1170], [1852, 1197], [1808, 1290], [1790, 1290], [1712, 1115]],
      grab: [[1715, 1040], [1845, 1040], [1840, 1080], [1830, 1130], [1836, 1170], [1856, 1200], [1850, 1320], [1805, 1310], [1712, 1115]],
    },
    arm2: {
      pivot: [2110, 1255],
      poly: [[2091, 1206], [2106, 1193], [2124, 1156], [2130, 1129], [2122, 1087], [2108, 1045], [2245, 1045], [2245, 1300], [2146, 1290]],
      grab: [[2083, 1210], [2106, 1193], [2124, 1156], [2130, 1129], [2122, 1087], [2108, 1045], [2245, 1045], [2245, 1310], [2095, 1320]],
    },
    // As linhas de movimento ao lado da cauda saem: a própria cauda balança.
    accessory: [0],
    accessoryHidden: true,
    tail: {
      // Cauda inteira, até onde ela entra no corpo; a borda direita desvia do braço esquerdo.
      pivot: [1820, 1488],
      poly: [[1600, 1225], [1755, 1225], [1776, 1252], [1792, 1290], [1803, 1330], [1795, 1390], [1800, 1440], [1818, 1468], [1834, 1512], [1834, 1540], [1600, 1540]],
      grab: [[1600, 1225], [1755, 1225], [1776, 1252], [1792, 1290], [1803, 1330], [1795, 1390], [1800, 1440], [1825, 1468], [1860, 1480], [1860, 1540], [1600, 1540]],
    },
  },
  atendimento: {
    tail: {
      // Cauda inteira, até onde ela entra no corpo; o pivô fica nesse ponto de entrada.
      pivot: [1000, 725],
      poly: [[790, 310], [985, 310], [995, 385], [1010, 450], [997, 500], [981, 550], [970, 600], [967, 650], [985, 690], [999, 705], [1018, 758], [1018, 775], [800, 775]],
      grab: [[790, 310], [985, 310], [995, 385], [1010, 450], [997, 500], [981, 550], [970, 600], [967, 650], [985, 690], [1005, 705], [1045, 712], [1045, 775], [800, 775]],
    },
    arm: {
      pivot: [1323, 490],
      poly: [[1295, 417], [1312, 405], [1330, 385], [1345, 352], [1500, 352], [1500, 580], [1369, 556]],
      grab: [[1280, 422], [1312, 405], [1330, 385], [1345, 352], [1500, 352], [1500, 580], [1340, 575], [1290, 540]],
    },
  },
  duvida: {
    tail: {
      // Cauda inteira, até onde ela entra no corpo; o pivô fica nesse ponto de entrada.
      pivot: [1022, 1560],
      poly: [[820, 1190], [990, 1190], [994, 1250], [993, 1300], [998, 1350], [992, 1400], [982, 1450], [982, 1500], [1000, 1535], [1022, 1543], [1046, 1584], [1046, 1615], [830, 1615]],
      grab: [[820, 1190], [990, 1190], [994, 1250], [993, 1300], [998, 1350], [992, 1400], [982, 1450], [982, 1500], [1000, 1535], [1028, 1543], [1070, 1550], [1070, 1615], [830, 1615]],
    },
    accessory: [2, 0],
    accessoryPivot: [1376, 1040],
    eyes: [{ index: 4, center: [1155, 1165] }, { index: 5, center: [1263, 1132] }],
  },
};
