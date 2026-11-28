import { useState } from 'react';
import { useItemEditor } from '../../hooks/useItemEditor';
import EditFields from '../EditFields/EditFields';
import './ItemRow.css';

function ItemRow({
    item,
    onUpdate,
    onDelete,
    isOwner = true,
    showId = true,
    alwaysOpen = false,
    selectButton = false,
    children,
}) {
    const editor = useItemEditor(item, onUpdate);
    const [isExpanded, setIsExpanded] = useState(false);

    const isOpen = alwaysOpen || isExpanded;
    const isHeadClickable = !alwaysOpen && !selectButton;
    const toggleOpen = () => setIsExpanded((open) => !open);

    const handleDelete = () => {
        if (window.confirm('Delete this item?')) {
            onDelete();
        }
    };

    return (
        <div className={`item-row${isOpen ? ' item-row--selected' : ''}`}>
            {editor.isEditing ? (
                <>
                    {showId && <span className="item-row__id item-row__id--editing">#{item.id}</span>}

                    <div className="item-row__edit">
                        <EditFields
                            fields={editor.editableFields}
                            values={editor.draftFields}
                            onChange={editor.changeField}
                        />
                        <div className="item-row__actions">
                            <button className="btn btn-primary btn-sm" onClick={editor.saveFields}>Save</button>
                            <button className="btn btn-secondary btn-sm" onClick={editor.cancelEditing}>Cancel</button>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div
                        className={`item-row__head${selectButton ? ' item-row__head--buttoned' : ''}`}
                        role={isHeadClickable ? 'button' : undefined}
                        aria-expanded={isHeadClickable ? isOpen : undefined}
                        onClick={isHeadClickable ? toggleOpen : undefined}
                    >
                        {showId && <span className="item-row__id">#{item.id}</span>}
                        <span className="item-row__title">{item.title}</span>
                        {selectButton && (
                            <button
                                type="button"
                                className="btn btn-secondary btn-sm item-row__select"
                                onClick={toggleOpen}
                            >
                                {isOpen ? 'Unselect' : 'Select'}
                            </button>
                        )}
                    </div>

                    {children && isOpen && (
                        <div className="item-row__extras">{children}</div>
                    )}
                    {isOpen && isOwner && (
                        <div className="item-row__actions">
                            <button className="btn btn-secondary btn-sm" onClick={editor.startEditing}>Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={handleDelete}>Delete</button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default ItemRow;
