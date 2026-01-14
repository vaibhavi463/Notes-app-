import { Extension, isAtStartOfNode } from "@tiptap/core";

const ListBackspaceExit = Extension.create({
  name: "listBackspaceExit",

  // Ensure this runs before StarterKit's default keymaps.
  priority: 10000,

  addKeyboardShortcuts() {
    return {
      Backspace: () => {
        const { state } = this.editor;
        const { selection } = state;

        // Only handle a simple cursor (no selection range)
        if (selection.from !== selection.to) return false;

        // Only at the very start of the current textblock (typical after creating an empty list item)
        if (!isAtStartOfNode(state)) return false;

        const { $from } = selection;

        // Find the nearest list-like item ancestor
        for (let depth = $from.depth; depth > 0; depth -= 1) {
          const node = $from.node(depth);
          const nodeName = node.type.name;

          if (nodeName !== "listItem" && nodeName !== "taskItem") continue;

          // "Empty list item" should behave like Word/Notion: Backspace exits the list.
          // Rely on textContent instead of a strict child shape to be resilient.
          if (node.textContent.trim().length !== 0) return false;

          if (!this.editor.schema.nodes[nodeName]) return false;

          // Lift the empty list item out of the list => becomes a normal paragraph after the list
          return this.editor.chain().liftListItem(nodeName).run();
        }

        return false;
      },
    };
  },
});

export default ListBackspaceExit;
