import Button from "./Button.jsx";

export default function ButtonGroup({ onMarkAllAsComplete, onMarkAllAsIncomplete, onResetToInitial, onRemoveAllItems }) {
  const secondaryButtons = [
    {
      text: "Mark all as complete",
      onClick: onMarkAllAsComplete,
    },
    {
      text: "Mark all as incomplete",
      onClick: onMarkAllAsIncomplete,
    },
    {
      text: "Reset to initial",
      onClick: onResetToInitial,
    },
    {
      text: "Remove all items",
      onClick: onRemoveAllItems,
    }
  ];

  return (
    <section className="button-group">
      {secondaryButtons.map(({ text, onClick }) => (
        <Button
          key={text + onClick.toString()}
          buttonType="secondary"
          onClick={onClick}
        >
          {text}
        </Button>
      ))}
    </section>
  )
}