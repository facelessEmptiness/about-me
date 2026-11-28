# Фон и логотип рисуем сами

Страница повторяет мой терминал (Ghostty, Catppuccin Mocha, fastfetch, Starship), но три элемента оттуда в публичный репозиторий не берём:

- **Обои** `evening-sky` из catppuccin-wallpapers: официальный репозиторий удалён, лицензия фото неясна. Вместо них — своя SVG-сцена заката в `components/Wallpaper.tsx`.
- **Логотип Fedora** в fastfetch — товарный знак. Вместо него — ASCII-инициалы «NS» (`content/ascii.ts`).
- **JetBrainsMono Nerd Font** весит около 2 МБ. Иконки взяты из `lucide-react` (ISC), шрифт — обычный JetBrains Mono (OFL).

Не «улучшать» страницу, подставляя оригинальные обои или лого.
