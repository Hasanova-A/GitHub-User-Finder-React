# GitHub User Finder App 🔍🐙

Salam! Bu repositorydə **React.js** və **GitHub REST API** istifadə edərək hazırladığım "GitHub İstifadəçi Axtarışı" (User Finder) tətbiqi yerləşir. Bu layihənin əsas məqsədi kənar serverlərdən (API) asinxron məlumat çəkmək, React state-lərini (vəziyyətlərini) idarə etmək və xarici UI/UX kitabxanalarını layihəyə inteqrasiya etmək bacarıqlarımı nümayiş etdirməkdir.

## 🛠 Nələri öyrəndim və tətbiq etdim?

- **API İnteqrasiyası (Axios):** Standart `fetch` əvəzinə, HTTP sorğularını daha rahat idarə etmək üçün `axios` kitabxanasından istifadə etdim. İstifadəçinin daxil etdiyi ada uyğun olaraq `https://api.github.com/search/users` ünvanına müraciət edərək istifadəçi məlumatlarını (avatar, link, ad) çəkdim.
- **Komponentlərarası Məlumat Ötürülməsi (Props):** Axtarış dəyərini (keyboard) Alt komponentdən (`Search.jsx`) Ana komponentə (`App.jsx`) prop funksiyası vasitəsilə ötürdüm və gələn cavabı (response) digər Alt komponentə (`Users.jsx`) göndərərək ekrana çap etdirdim.
- **Yüklənmə Vəziyyəti (Loading State & Ldrs):** API-dan cavab gələnə qədər ekranda peşəkar bir yüklənmə (loading) animasiyası göstərmək üçün `ldrs` (Trefoil) kitabxanasından və `loading` state-indən istifadə etdim.
- **Xəta İdarəetməsi (SweetAlert2):** İstifadəçi axtarış qutusunu boş buraxıb düyməyə basdıqda standart brauzer xəbərdarlığı (alert) əvəzinə, `SweetAlert2` kitabxanası ilə daha estetik və qaranlıq temalı (dark theme) bir xəbərdarlıq pəncərəsi (modal) çıxardım.
- **Sürüşdürmə Animasiyaları (AOS):** İstifadəçi kartları (`SingleUser.jsx`) ekranda görünəndə onların cəlbedici şəkildə "flip-left" (sola dönmə) animasiyası ilə gəlməsi üçün `AOS` (Animate On Scroll) kitabxanasını və `useEffect` hook-unu layihəyə əlavə etdim.
- **Şərti Render (Conditional Rendering):** Axtarış nəticəsində heç bir istifadəçi tapılmadıqda və ya axtarış yenicə başlayanda ekranda dinamik olaraq "Users Not Found" mesajının verilməsini tənzimlədim.

## 📂 Layihənin Arxitekturası
- `src/App.jsx` - API sorğusunun atıldığı və Loading vəziyyətinin idarə edildiyi ana komponent.
- `src/components/Search.jsx` - İstifadəçi girişini (input) qəbul edən və xətaları (SweetAlert2) yoxlayan axtarış bloku.
- `src/components/Users.jsx` - API-dan gələn məlumatları `map()` ilə dövrə salan qrid (Grid) sistemi.
- `src/components/SingleUser.jsx` - Hər bir GitHub istifadəçisini fərdi olaraq (şəkil, ad, profil linki və animasiya ilə) göstərən UI kartı.

