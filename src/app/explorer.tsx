"use client";
import { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Compass,
  Bookmark,
  BookOpen,
  Sun,
  Moon,
  Plus,
  Search,
  Image as Picture,
  Video,
  PenLine,
  Megaphone,
  CodeXml,
  Palette,
  Zap,
  GraduationCap,
  LayoutGrid,
  List,
  Copy,
  Orbit,
  ZoomIn,
  X,
  ChevronDown,
  SlidersHorizontal,
  Check,
  BadgeCheck,
  ExternalLink,
  Trash2,
  Layers,
  ArrowDownWideNarrow,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { search, save, remove } from "./actions";
import type { Item } from "./catalog";
const icons = [
  LayoutGrid,
  Picture,
  Video,
  PenLine,
  Megaphone,
  CodeXml,
  Palette,
  Zap,
  GraduationCap,
];
const colors = [
  "",
  "181 136 255",
  "87 177 255",
  "247 190 83",
  "255 139 76",
  "65 214 183",
  "244 134 197",
  "193 245 86",
  "123 165 255",
];
const key = (i: Item) => (i.id ? "#" + i.id : i.name);
const num = (n: number) => n.toLocaleString("en-US");
function Waves() {
  return (
    <svg
      className="waves"
      viewBox="0 0 1440 420"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="fade">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <g id="ribbon">
          {Array.from({ length: 45 }, (_, i) => (
            <path
              key={i}
              d={`M-25 ${110 + 5 * i} C155 ${80 + i * 6.9} 200 ${422 - i * 4.6} 555 ${314 + i * 2.3}`}
              fill="none"
              stroke="url(#fade)"
              strokeWidth=".85"
              opacity={0.65 - i * 0.01}
            />
          ))}
          {Array.from({ length: 38 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${304 + i * 3.5} Q208 ${107 + i * 4.6} 506 ${336 + i * 1.4}`}
              fill="none"
              stroke="url(#fade)"
              opacity=".17"
              strokeWidth=".75"
            />
          ))}
        </g>
      </defs>
      <use href="#ribbon" />
      <use href="#ribbon" transform="translate(1440 -12) scale(-1 1)" />
      {Array.from({ length: 80 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 397) % 1440}
          cy={((i * i * 71) % 375) + 18}
          r={i % 5 === 0 ? 1.7 : 0.85}
          opacity={0.15 + (i % 7) / 12}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
export default function Explorer({
  initial,
  categories,
  count,
}: {
  initial: Awaited<ReturnType<typeof search>>;
  categories: string[];
  count: number;
}) {
  const [data, setData] = useState(initial),
    [q, Q] = useState(""),
    [cat, C] = useState(0),
    [kind, K] = useState(0),
    [sort, S] = useState(0),
    [page, P] = useState(0),
    [fav, F] = useState<string[]>([]),
    [saved, V] = useState(false),
    [light, L] = useState(false),
    [list, T] = useState(false),
    [modal, M] = useState(""),
    [entry, E] = useState<Item>(),
    [msg, A] = useState(""),
    [rev, R] = useState(0),
    [busy, B] = useState(false),
    [error, H] = useState("");
  const input = useRef<HTMLInputElement>(null),
    area = useRef<HTMLElement>(null),
    dialog = useRef<HTMLDialogElement>(null),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    F(JSON.parse(localStorage.favorites || "[]"));
    L(localStorage.theme === "light");
    function slash(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        !dialog.current?.open &&
        document.activeElement !== input.current
      ) {
        e.preventDefault();
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", slash);
    return () => window.removeEventListener("keydown", slash);
  }, []);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
    else dialog.current?.close();
    H("");
  }, [modal]);
  const favorites = saved ? fav : undefined;
  useEffect(() => {
    let active = true;
    const t = setTimeout(async () => {
      try {
        const next = await search(q, cat, kind, sort, page * 24, favorites);
        if (active) {
          if (page && !next.items.length) P(0);
          else setData(next);
        }
      } catch {
        if (active) notify("تعذّر تحميل النتائج، حاول مجددًا");
      }
    }, 180);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [q, cat, kind, sort, page, favorites, rev]);
  function notify(s: string) {
    A(s);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => A(""), 2200);
  }
  function toggle(i: Item) {
    const k = key(i),
      next = fav.includes(k) ? fav.filter((v) => v !== k) : [...fav, k];
    F(next);
    localStorage.favorites = JSON.stringify(next);
    notify(fav.includes(k) ? "أُزيل من المفضلة" : "أُضيف إلى المفضلة");
  }
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      notify("تم النسخ");
    } catch {
      notify("تعذّر النسخ التلقائي، انسخ النص يدويًا");
    }
  }
  function reset(v = false, k = 0) {
    Q("");
    C(0);
    K(k);
    S(0);
    V(v);
    P(0);
  }
  function scroll() {
    area.current?.scrollIntoView({ behavior: "smooth" });
  }
  function open(i: Item) {
    E(i);
    M("details");
  }
  const toast = msg && (
    <div className="toast" role="status">
      {msg}
    </div>
  );
  return (
    <div className={light ? "app light" : "app"}>
      <header>
        <div className="wrap bar">
          <button
            className="logo"
            onClick={() => {
              reset();
              window.scrollTo({ top: 0 });
            }}
          >
            <span>
              <Terminal size={27} strokeWidth={3} />
            </span>
            برومبتلي
          </button>
          <nav>
            <button
              className={!saved ? "on" : ""}
              onClick={() => {
                reset();
                scroll();
              }}
            >
              <Compass />
              استكشف
            </button>
            <button
              className={saved ? "on" : ""}
              onClick={() => {
                reset(true);
                scroll();
              }}
            >
              <Bookmark />
              المفضلة{fav.length ? ` (${fav.length})` : ""}
            </button>
            <button onClick={() => M("guide")}>
              <BookOpen />
              دليل الاستخدام
            </button>
          </nav>
          <div className="left">
            <button
              className="theme"
              aria-label="تبديل المظهر"
              onClick={() => {
                L(!light);
                localStorage.theme = light ? "dark" : "light";
              }}
            >
              {light ? <Moon /> : <Sun />}
            </button>
            <button className="primary" onClick={() => M("add")}>
              <Plus />
              إضافة اختصار
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero">
          <Waves />
          <div className="center">
            <div className="badge">
              <Sparkles size={15} /> أكثر من{" "}
              {num(Math.floor(count / 1000) * 1000)} اختصار في مكان واحد
            </div>
            <h1>
              موسوعة اختصارات <em>البرومبت</em>
            </h1>
            <p>
              اكتشف وانسخ اختصارات البرومبت الرسمية وغير الرسمية لأدوات الذكاء
              الاصطناعي
            </p>
            <div className="search">
              <Search size={24} />
              <input
                aria-label="بحث"
                ref={input}
                placeholder="ابحث عن اختصار، وصف، أو أداة..."
                value={q}
                onChange={(e) => {
                  Q(e.target.value);
                  P(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") scroll();
                }}
              />
              {q ? (
                <button
                  aria-label="مسح"
                  onClick={() => {
                    Q("");
                    P(0);
                  }}
                >
                  <X />
                </button>
              ) : (
                <kbd>/</kbd>
              )}
            </div>
            <div className="popular">
              <span>
                <TrendingUp />
                جرّب البحث عن:
              </span>
              {["360", "ads", "zoomin", "imagine", "code"].map((x) => (
                <button
                  dir="ltr"
                  key={x}
                  onClick={() => {
                    reset();
                    Q("/" + x);
                    scroll();
                  }}
                >
                  /{x}
                </button>
              ))}
            </div>
          </div>
        </section>
        <section ref={area} className="wrap catalog">
          <div className="categories">
            {categories.map((c, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={c}
                  className={cat === i ? "active" : ""}
                  onClick={() => {
                    C(i);
                    P(0);
                  }}
                >
                  <Icon />
                  {c}
                </button>
              );
            })}
          </div>
          <div className="toolbar">
            <h2>
              {saved
                ? "المفضلة"
                : q
                  ? "نتائج البحث"
                  : cat
                    ? categories[cat]
                    : "جميع الاختصارات"}{" "}
              <small>{num(data.total)}</small>
            </h2>
            <div className="tools">
              <label className={kind ? "picked" : ""}>
                <SlidersHorizontal />
                {["تصفية", "رسمية", "غير رسمية", "اختصاراتي"][kind]}
                <ChevronDown />
                <select
                  aria-label="تصفية"
                  value={kind}
                  onChange={(e) => {
                    K(+e.target.value);
                    P(0);
                  }}
                >
                  {["كل الأنواع", "رسمية", "غير رسمية", "اختصاراتي"].map(
                    (x, i) => (
                      <option key={x} value={i}>
                        {x}
                      </option>
                    ),
                  )}
                </select>
              </label>
              <label>
                <ArrowDownWideNarrow />
                {["المميزة", "أبجديًا", "ترتيب عكسي"][sort]}
                <ChevronDown />
                <select
                  aria-label="الترتيب"
                  value={sort}
                  onChange={(e) => {
                    S(+e.target.value);
                    P(0);
                  }}
                >
                  {["المميزة", "أبجديًا", "ترتيب عكسي"].map((x, i) => (
                    <option key={x} value={i}>
                      {x}
                    </option>
                  ))}
                </select>
              </label>
              <div className="view">
                <button
                  aria-label="شبكة"
                  className={!list ? "chosen" : ""}
                  onClick={() => T(false)}
                >
                  <LayoutGrid />
                </button>
                <button
                  aria-label="قائمة"
                  className={list ? "chosen" : ""}
                  onClick={() => T(true)}
                >
                  <List />
                </button>
              </div>
            </div>
          </div>
          <div className={list ? "cards rows" : "cards"}>
            {data.items.map((i) => {
              const idx = categories.indexOf(i.category),
                Icon =
                  i.name === "/360"
                    ? Orbit
                    : i.name === "/zoomin"
                      ? ZoomIn
                      : icons[idx] || Layers;
              const marked = fav.includes(key(i));
              return (
                <article
                  key={key(i)}
                  style={{ "--tone": colors[idx] } as React.CSSProperties}
                >
                  <div className="cardtop">
                    <button className="title" onClick={() => open(i)}>
                      <span className="icon">
                        <Icon size={25} />
                      </span>
                      <b dir="ltr">{i.name}</b>
                    </button>
                    <button
                      aria-label="حفظ في المفضلة"
                      title="المفضلة"
                      className={marked ? "marked" : ""}
                      onClick={() => toggle(i)}
                    >
                      <Bookmark fill={marked ? "currentColor" : "none"} />
                    </button>
                    <button
                      title={i.source ? "نسخ الأمر" : "نسخ البرومبت"}
                      aria-label="نسخ"
                      onClick={() => copy(i.prompt)}
                    >
                      <Copy />
                    </button>
                  </div>
                  <p>{i.desc}</p>
                  <div className="tags">
                    <span>{i.category}</span>
                    <span>
                      {i.source ? (
                        <>
                          <BadgeCheck />
                          {i.source.split(" · ")[0]}
                        </>
                      ) : i.id ? (
                        "شخصي"
                      ) : (
                        "غير رسمي"
                      )}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
          {!data.total ? (
            <div className="empty">
              {saved && !fav.length
                ? "لم تحفظ أي اختصارات بعد. استخدم علامة الحفظ على البطاقة."
                : "لا توجد اختصارات مطابقة."}
              <button onClick={() => reset()}>عرض جميع الاختصارات</button>
            </div>
          ) : (
            data.total > 24 && (
              <div className="pages">
                <button
                  disabled={!page}
                  onClick={() => {
                    P(page - 1);
                    scroll();
                  }}
                >
                  السابق
                </button>
                {page + 1} من {Math.ceil(data.total / 24)}
                <button
                  disabled={(page + 1) * 24 >= data.total}
                  onClick={() => {
                    P(page + 1);
                    scroll();
                  }}
                >
                  التالي
                </button>
              </div>
            )
          )}
        </section>
      </main>
      <dialog
        ref={dialog}
        onCancel={() => M("")}
        onClick={(e) => {
          if (e.target === dialog.current) M("");
        }}
      >
        <div className="inside">
          <button className="close" aria-label="إغلاق" onClick={() => M("")}>
            <X />
          </button>
          {modal === "details" && entry && (
            <>
              <h2>
                <b dir="ltr">{entry.name}</b>
              </h2>
              <p>{entry.desc}</p>
              {entry.source ? (
                <p>
                  أمر رسمي في{" "}
                  <a target="_blank" rel="noreferrer" href={entry.url}>
                    {entry.source} <ExternalLink size={15} />
                  </a>
                  . اكتب الأمر في واجهة المنصة واختره من القائمة، ثم أكمل الحقول
                  المطلوبة إن وجدت.
                </p>
              ) : (
                <p>
                  {entry.id
                    ? "اختصار شخصي"
                    : "اختصار غير رسمي من إعداد الموسوعة"}
                  ، لا يعمل اسمه وحده كأمر مدمج. انسخ النص واستبدل ما بين
                  الأقواس قبل استخدامه.
                </p>
              )}
              <pre dir="auto">{entry.prompt}</pre>
              <div className="buttons">
                <button className="primary" onClick={() => copy(entry.prompt)}>
                  <Copy />
                  {entry.source ? "نسخ الأمر" : "نسخ البرومبت"}
                </button>
                {!entry.source && (
                  <button onClick={() => copy(entry.name)}>نسخ الاختصار</button>
                )}
                {entry.id && (
                  <button aria-label="حذف" onClick={() => M("confirm")}>
                    <Trash2 />
                  </button>
                )}
              </div>
            </>
          )}
          {modal === "confirm" && (
            <>
              <h2>حذف الاختصار؟</h2>
              <p>سيتم حذف هذا الاختصار الشخصي نهائيًا.</p>
              <button
                className="primary"
                onClick={async () => {
                  try {
                    await remove(entry!.id!);
                    R(rev + 1);
                    M("");
                  } catch {
                    H("تعذر الحذف");
                  }
                }}
              >
                تأكيد الحذف
              </button>
            </>
          )}
          {modal === "guide" && (
            <>
              <h2>دليل الاستخدام</h2>
              <p>
                اضغط على / للبحث بالاسم أو الوصف أو المنصة. اختر الفئة ثم استخدم
                «تصفية» للفصل بين الأنواع.
              </p>
              <h3>الأوامر الرسمية</h3>
              <p>
                تحمل اسم المنصة وعلامة التوثيق. افتح البطاقة للوصول إلى المصدر.
                قد تختلف الأوامر حسب الإصدار والاشتراك.
              </p>
              <h3>الاختصارات غير الرسمية</h3>
              <p>
                أسماء مختصرة لقوالب عربية أعدّتها الموسوعة، ومنها قوالب مولّدة
                بدمج مهام ومجالات مختلفة. زر النسخ ينسخ التعليمات الكاملة لا
                الاسم. الصقها في أداة تدعم المهمة وخصّص التفاصيل.
              </p>
              <h3>مكتبتك الشخصية</h3>
              <p>
                احفظ بطاقاتك المفضلة محليًا أو أضف قالبًا خاصًا. الاختصارات الشخصية
                محفوظة على الخادم ومرتبطة بملف تعريف ارتباط هذا المتصفح. مسحه
                يفقدك الوصول إليها.
              </p>
            </>
          )}
          {modal === "add" && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                B(true);
                try {
                  await save(
                    "/" + String(f.get("name")).replace(/^\//, ""),
                    String(f.get("category")),
                    String(f.get("prompt")),
                  );
                  R(rev + 1);
                  reset(false, 3);
                  M("");
                  scroll();
                  notify("تم حفظ الاختصار");
                } catch {
                  H("تعذّر الحفظ، تحقق من البيانات وحاول مجددًا");
                } finally {
                  B(false);
                }
              }}
            >
              <h2>إضافة اختصار</h2>
              <p>اختصار شخصي مرتبط بهذا المتصفح فقط.</p>اسم الاختصار
              <input
                required
                name="name"
                pattern="/?[a-zA-Z0-9_\x2D]{1,40}"
                title="حروف إنجليزية وأرقام وشرطة فقط"
                dir="ltr"
                placeholder="/my-prompt"
              />
              الفئة
              <select name="category">
                {categories.slice(1).map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              نص البرومبت
              <textarea name="prompt" required maxLength={4000} rows={4} />
              <button disabled={busy} className="primary">
                <Check />
                حفظ الاختصار
              </button>
            </form>
          )}
          {error && <p>{error}</p>}
          {modal && toast}
        </div>
      </dialog>
      {!modal && toast}
    </div>
  );
}
