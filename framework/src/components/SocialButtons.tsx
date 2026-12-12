export function SocialButtons() {
  return (
    <div className="social-buttons" aria-label="Вход через социальные сети">
      <button type="button" onClick={() => window.alert("Вход через VK скоро появится")}>
        VK
      </button>
      <button
        type="button"
        onClick={() => window.alert("Вход через Telegram скоро появится")}
      >
        Telegram
      </button>
    </div>
  );
}
