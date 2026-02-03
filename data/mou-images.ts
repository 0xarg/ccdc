/**
 * MOU partner institution logos - explicit imports (Next.js/Turbopack compatible)
 * Add new images: 1) add file to assets/mou/, 2) add import + entry below
 */
import au from "@/assets/mou/au.jpg";
import bcu from "@/assets/mou/bcu.jpg";
import bu from "@/assets/mou/bu.jpg";
import ca from "@/assets/mou/ca.jpg";
import cgu from "@/assets/mou/cgu.jpg";
import chsu from "@/assets/mou/chsu.jpg";
import cobp from "@/assets/mou/cobp.jpg";
import dhc from "@/assets/mou/dhc.jpg";
import dscau from "@/assets/mou/dscau.jpg";
import dtbic from "@/assets/mou/dtbic.jpg";
import du from "@/assets/mou/du.jpg";
import dunn from "@/assets/mou/dunn.jpg";
import ece from "@/assets/mou/ece.jpg";
import gpc from "@/assets/mou/gpc.jpg";
import gu from "@/assets/mou/gu.jpg";
import hrtcc from "@/assets/mou/hrtcc.jpg";
import iju from "@/assets/mou/iju.jpg";
import khtc from "@/assets/mou/khtc.jpg";
import kou from "@/assets/mou/kou.jpg";
import kpacea from "@/assets/mou/kpacea.jpg";
import ktc from "@/assets/mou/ktc.jpg";
import ku from "@/assets/mou/ku.jpg";
import kuc from "@/assets/mou/kuc.jpg";
import kwu from "@/assets/mou/kwu.jpg";
import mba from "@/assets/mou/mba.jpg";
import sdu from "@/assets/mou/sdu.jpg";
import shu from "@/assets/mou/shu.jpg";
import srhc from "@/assets/mou/srhc.jpg";
import tu from "@/assets/mou/tu.jpg";
import tvcd from "@/assets/mou/tvcd.jpg";
import whsu from "@/assets/mou/whsu.jpg";
import yau from "@/assets/mou/yau.jpg";

const images = [
  au, bcu, bu, ca, cgu, chsu, cobp, dhc, dscau, dtbic, du, dunn, ece, gpc, gu,
  hrtcc, iju, khtc, kou, kpacea, ktc, ku, kuc, kwu, mba, sdu, shu, srhc, tu,
  tvcd, whsu, yau,
] as const;

const names: Record<string, string> = {
  au: "Ansan University",
  bcu: "Baekseok Culture University",
  bu: "Baekseok University",
  ca: "Caritas Academy",
  cgu: "Changchun Guanghua University",
  chsu: "Chungbuk Health & Science University",
  cobp: "College of Business & Professional Studies",
  dhc: "Daegu Health College",
  dscau: "Digital Seoul Culture Arts University",
  dtbic: "Daegu Technopark Bio Industry Center",
  du: "Daejin University",
  dunn: "Daily University News Network",
  ece: "EC English",
  gpc: "Gangwon Provincial College",
  gu: "Gachon University",
  hrtcc: "Hyatt Regency Tysons Corner Center",
  iju: "Incheon JEI University",
  khtc: "Korea Hotel and Tourism College",
  kou: "Kyungdong University",
  kpacea: "Korea Pro-Make-Up Artists Career Exchange Association",
  ktc: "Korea Tourism College",
  ku: "Konyang University",
  kuc: "Kunjang University",
  kwu: "Kwandong University",
  mba: "MBC Academy Beauty School",
  sdu: "Seoul Digital University",
  shu: "Sahmyook Health University",
  srhc: "Seoul Robotics High School",
  tu: "Tongmyong University",
  tvcd: "Technological Vocational College of Dezhou",
  whsu: "Wonkwang Health Science University",
  yau: "Yewon Arts University",
};

const keys = ["au", "bcu", "bu", "ca", "cgu", "chsu", "cobp", "dhc", "dscau", "dtbic", "du", "dunn", "ece", "gpc", "gu", "hrtcc", "iju", "khtc", "kou", "kpacea", "ktc", "ku", "kuc", "kwu", "mba", "sdu", "shu", "srhc", "tu", "tvcd", "whsu", "yau"] as const;

export const mouPartners = keys.map((key, i) => ({
  name: names[key] ?? key.toUpperCase(),
  logo: (images[i] as { src: string }).src,
}));
