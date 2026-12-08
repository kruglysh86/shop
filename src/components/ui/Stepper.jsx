/**
 * Переключатель количества.
 * value — текущее число.
 * onChange — сообщает новое число после нажатия «−» или «+».
 *
 * @param {object} props
 * @param {number} props.value Текущее количество.
 * @param {(value: number) => void} props.onChange Новое количество.
 * @returns {import('react').JSX.Element}
 */
function Stepper({ value, onChange }) {
  // Ниже единицы не уходим: в корзине товар уже добавлен.
  const decrease = () => {
    if (value <= 1) {
      return
    }

    onChange(value - 1)
  }

  // Каждый «+» увеличивает количество на один.
  const increase = () => {
    onChange(value + 1)
  }

  return (
    <div className="stepper">
      <button
        type="button"
        aria-label="Уменьшить количество"
        disabled={value <= 1}
        onClick={decrease}
      >
        −
      </button>
      <span>{value}</span>
      <button type="button" aria-label="Увеличить количество" onClick={increase}>
        +
      </button>
    </div>
  )
}

export default Stepper
