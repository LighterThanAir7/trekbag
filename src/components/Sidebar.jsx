import AddItemForm from "./AddItemForm.jsx";
import ButtonGroup from "./ButtonGroup.jsx";

export default function Sidebar(
  {
    handleAddItem,
    handleMarkAllAsComplete,
    handleMarkAllAsIncomplete,
    handleResetToInitial,
    handleRemoveAllItems
  })
{
  return (
    <div className="sidebar">
      <AddItemForm onAddItem={handleAddItem} />
      <ButtonGroup
        onMarkAllAsComplete={handleMarkAllAsComplete}
        onMarkAllAsIncomplete={handleMarkAllAsIncomplete}
        onResetToInitial={handleResetToInitial}
        onRemoveAllItems={handleRemoveAllItems}
      />
    </div>
  )
}