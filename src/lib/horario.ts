import { horarios } from "@/data/clinica";

/** Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher). */
function pascoa(ano: number): Date {
  const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  return new Date(Date.UTC(ano, mes - 1, ((h + l - 7 * m + 114) % 31) + 1));
}

const FIXOS = ["01-01", "04-21", "05-01", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"];

/** Feriado nacional? `iso` no formato AAAA-MM-DD. */
export function ehFeriado(iso: string): boolean {
  if (FIXOS.includes(iso.slice(5))) return true;
  const sexta = pascoa(Number(iso.slice(0, 4)));
  sexta.setUTCDate(sexta.getUTCDate() - 2);
  return sexta.toISOString().slice(0, 10) === iso;
}

const minutos = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

function horarioDoDia(iso: string) {
  const dia = new Date(`${iso}T12:00:00Z`).getUTCDay();
  if (dia === 0 || ehFeriado(iso)) return horarios.domingo;
  return dia === 6 ? horarios.sabado : horarios.semana;
}

export type Situacao = { aberto: boolean; texto: string };

/** Situação da clínica no instante informado, sempre no fuso de São Paulo. */
export function situacao(agora: Date): Situacao {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Sao_Paulo", hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
    }).formatToParts(agora).map((x) => [x.type, x.value]),
  );
  const hoje = `${p.year}-${p.month}-${p.day}`;
  const t = Number(p.hour) * 60 + Number(p.minute);
  const h = horarioDoDia(hoje);
  if (t < minutos(h.abre)) return { aberto: false, texto: `Fechado agora, abre hoje às ${h.abre}` };
  if (t < minutos(h.fecha)) return { aberto: true, texto: `Aberto agora, até ${h.fecha}` };
  const d = new Date(`${hoje}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return { aberto: false, texto: `Fechado agora, abre amanhã às ${horarioDoDia(d.toISOString().slice(0, 10)).abre}` };
}
