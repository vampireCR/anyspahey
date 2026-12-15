import { useState } from "react";
import {
  Home, UserRound, Users, Mail, BookOpen, Settings, Search, Bell,
  Plus, Heart, MessageCircle, Music2, Camera, Sparkles, Menu, X,
  Palette, Image, LogIn, UserPlus, ChevronRight, Phone, Contact, MoreHorizontal
} from "lucide-react";
import { friends, posts } from "./data/mockData";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProfileCard from "./components/ProfileCard";
import "./styles/layout.css";

const navItems = [
  ["Home", Home], ["My Profile", UserRound], ["Friends", Users],
  ["Messages", Mail], ["Blog", BookOpen], ["Settings", Settings]
];

export default function App() {
  const [active, setActive] = useState("Home");
  const [liked, setLiked] = useState([]);
  const [notice, setNotice] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("classic");
  const [newPost, setNewPost] = useState("");
  const [feed, setFeed] = useState(posts);

  const notify = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const publish = () => {
    if (!newPost.trim()) return;
    setFeed([{ author: "viktor", time: "только что", text: newPost.trim(), likes: 0, avatar: "https://i.pravatar.cc/100?img=11" }, ...feed]);
    setNewPost("");
    notify("Запись опубликована ✦");
  };

  return (
    <div className={`app theme-${theme}`}>
      <Navbar onMenu={() => setMobileOpen(!mobileOpen)} onNotify={() => notify("Новых уведомлений пока нет")} />
      <div className="page-wrap">
        <div className={`mobile-sidebar ${mobileOpen ? "open" : ""}`}>
          <button className="close-menu" onClick={() => setMobileOpen(false)}><X size={18}/></button>
          <Sidebar active={active} onSelect={(v) => {setActive(v); setMobileOpen(false);}} items={navItems} />
        </div>
        <aside className="left-column">
          <Sidebar active={active} onSelect={setActive} items={navItems} />
          <div className="side-note">
            <Sparkles size={16}/>
            <strong>your space.</strong>
            <span>your people. your rules.</span>
            <small>made for the internet nostalgia ✦</small>
          </div>
        </aside>

        <main className="main-column">
          <div className="welcome-banner">
            <div>
              <span className="eyebrow">APPLEBOOK × SPACEHEY</span>
              <h1>Твой мир. <em>Твои правила.</em> <span>✦</span></h1>
              <p>Старая школа интернета, современная оболочка и место, которое действительно принадлежит тебе.</p>
            </div>
            <div className="banner-sticker">a<span>✦</span><small>YOUR<br/>SPACE</small></div>
          </div>

          {active === "Home" && <>
            <div className="section-heading"><div><span className="eyebrow">THE LATEST</span><h2>Лента друзей</h2></div><button className="soft-button" onClick={() => notify("Вы просматриваете свежие записи")}>Свежее <ChevronRight size={15}/></button></div>
            <div className="composer panel">
              <div className="composer-top"><img src="https://i.pravatar.cc/100?img=11" alt="Ваш аватар"/><textarea value={newPost} onChange={e => setNewPost(e.target.value)} placeholder="Что у тебя нового? Поделись с друзьями..." /></div>
              <div className="composer-bottom"><div><button onClick={() => notify("Загрузка изображений появится после подключения backend")}><Camera size={16}/> Фото</button><button onClick={() => notify("Музыкальные статусы скоро появятся")}><Music2 size={16}/> Музыка</button></div><button className="primary-button" onClick={publish}><Plus size={16}/> Опубликовать</button></div>
            </div>
            <div className="feed-list">
              {feed.map((post, i) => <article className="post panel" key={i}>
                <div className="post-head"><img src={post.avatar} alt=""/><div><strong>{post.author}</strong><span>{post.time}</span></div><button className="dots" onClick={() => notify("Дополнительные действия скоро появятся")}>•••</button></div>
                <p className="post-text">{post.text}</p>
                <div className="post-actions"><button className={liked.includes(i) ? "liked" : ""} onClick={() => setLiked(liked.includes(i) ? liked.filter(x => x !== i) : [...liked, i])}><Heart size={16} fill={liked.includes(i) ? "currentColor" : "none"}/> {post.likes + (liked.includes(i) ? 1 : 0)}</button><button onClick={() => notify("Комментарии скоро появятся")}><MessageCircle size={16}/> Комментировать</button><span>♡</span></div>
              </article>)}
            </div>
          </>}

          {active === "My Profile" && <ProfileCard notify={notify} />}
          {active === "Friends" && <section className="panel page-panel"><span className="eyebrow">YOUR PEOPLE</span><h2>Друзья</h2><div className="people-grid">{friends.map(f => <div className="person-card" key={f.name}><img src={f.avatar.replace("img= men","img=5")} alt=""/><strong>{f.name}</strong><span>{f.online ? "● В сети" : "○ Не в сети"}</span><button className="soft-button" onClick={() => notify(`Профиль ${f.name}`)}>Открыть профиль</button></div>)}</div></section>}
          {active === "Messages" && <section className="panel page-panel"><span className="eyebrow">YOUR INBOX</span><h2>Сообщения</h2><div className="empty-state"><Mail size={32}/><strong>Твоя личка пока тихая</strong><p>Когда подключим сервер, здесь появятся личные переписки.</p></div></section>}
          {active === "Blog" && <section className="panel page-panel"><span className="eyebrow">PERSONAL JOURNAL</span><h2>Блог</h2><div className="empty-state"><BookOpen size={32}/><strong>Твоя история начинается здесь</strong><p>Создавай заметки, длинные посты и маленькие дневниковые записи.</p><button className="primary-button" onClick={() => notify("Редактор блога добавим следующим этапом")}><Plus size={16}/> Новая запись</button></div></section>}
          {active === "Settings" && <section className="panel page-panel"><span className="eyebrow">MAKE IT YOURS</span><h2>Настройки</h2><div className="setting-row"><div><strong>Оформление</strong><span>Выбери настроение своей страницы</span></div><div className="theme-options"><button className={theme==="classic"?"selected":""} onClick={()=>setTheme("classic")}>Classic</button><button className={theme==="lavender"?"selected":""} onClick={()=>setTheme("lavender")}>Lavender</button><button className={theme==="midnight"?"selected":""} onClick={()=>setTheme("midnight")}>Midnight</button></div></div><div className="setting-row"><div><strong>Приватность</strong><span>Управление видимостью профиля</span></div><span className="coming-soon">Скоро</span></div><div className="setting-row"><div><strong>Аккаунт</strong><span>Данные и безопасность</span></div><span className="coming-soon">Скоро</span></div></section>}
        </main>

        <aside className="right-column">
          <div className="profile-mini panel"><div className="mini-cover"></div><img className="mini-avatar" src="https://i.pravatar.cc/120?img=11" alt="Viktor"/><strong>viktor</strong><span className="online-label">● online now</span><p>collecting moments, not things.</p><div className="mini-stats"><div><b>128</b><small>friends</small></div><div><b>24</b><small>posts</small></div><div><b>08</b><small>years</small></div></div><button className="outline-button" onClick={() => setActive("My Profile")}>Мой профиль <ChevronRight size={14}/></button></div>
          <div className="panel friends-panel"><div className="widget-title"><h3>Друзья онлайн</h3><span>02</span></div>{friends.filter(f=>f.online).map(f=><div className="friend-row" key={f.name}><img src={f.avatar.replace("img= men","img=5")} alt=""/><div><strong>{f.name}</strong><small>{f.mood}</small></div><i></i></div>)}<button className="text-link" onClick={()=>setActive("Friends")}>Все друзья <ChevronRight size={14}/></button></div>
          <div className="music-panel panel"><div className="music-art"><Music2 size={25}/></div><div className="music-info"><span>NOW PLAYING</span><strong>Space Song</strong><small>Beach House</small></div><button onClick={()=>notify("Музыкальный плеер подключим позже")}>▶</button><div className="music-progress"><i/></div></div>
          <div className="quote-card"><span>✦ A LITTLE REMINDER</span><p>“The internet used to feel like a place.”</p><small>— somewhere, online</small></div>
        </aside>
      </div>
      <footer>APPLEBOOK × SPACEHEY <span>✦</span> YOUR LITTLE PLACE ON THE INTERNET <span>·</span> 2026</footer>
      <nav className="glass-dock" aria-label="Основная навигация">
        <button className={active==="Home"?"dock-active":""} onClick={()=>setActive("Home")}><Home/><span>Лента</span></button>
        <button className={active==="Friends"?"dock-active":""} onClick={()=>setActive("Friends")}><Contact/><span>Люди</span></button>
        <button className={active==="Messages"?"dock-active":""} onClick={()=>setActive("Messages")}><Mail/><span>Чаты</span><i className="dock-dot"/></button>
        <button className={active==="My Profile"?"dock-active":""} onClick={()=>setActive("My Profile")}><UserRound/><span>Профиль</span></button>
        <button className={active==="Settings"?"dock-active":""} onClick={()=>setActive("Settings")}><MoreHorizontal/><span>Ещё</span></button>
      </nav>
      {notice && <div className="toast">{notice}</div>}
    </div>
  );
}