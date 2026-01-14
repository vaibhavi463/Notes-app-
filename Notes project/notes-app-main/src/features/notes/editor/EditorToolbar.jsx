import { useState, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Undo,
  Redo,
  List,
  ListOrdered,
  CheckSquare,
  Highlighter,
  Superscript as SupIcon,
  Subscript as SubIcon,
  Link as LinkIcon,
  Heading1,
  Heading2,
  Heading3,
  Type,
} from "lucide-react";

import { Button } from "@ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import { cn } from "@lib/utils";

export default function EditorToolbar({ editor }) {
  const [, forceUpdate] = useState({});

  useEffect(() => {
    if (!editor) return;

    const handleUpdate = () => {
      forceUpdate({});
    };
    
    editor.on('transaction', handleUpdate);
    
    return () => {
      editor.off('transaction', handleUpdate);
    };
  }, [editor]);

  if (!editor) return null;

  const btn = (active) =>
    cn(
      "h-8 w-8 p-0",
      active && "bg-primary/15 hover:bg-primary/20"
    );

  const handleBold = () => {
    editor.chain().focus().toggleBold().run();
  };

  const handleItalic = () => {
    editor.chain().focus().toggleItalic().run();
  };

  const handleUnderline = () => {
    editor.chain().focus().toggleUnderline().run();
  };

  const handleHighlight = () => {
    editor.chain().focus().toggleHighlight().run();
  };

  const handleSubscript = () => {
    editor.chain().focus().toggleSubscript().run();
  };

  const handleSuperscript = () => {
    editor.chain().focus().toggleSuperscript().run();
  };

  const handleLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL:", previousUrl || "");
    
    if (url === null) return;
    
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const handleHeading = (level) => {
    editor.chain().focus().toggleHeading({ level }).run();
  };

  const handleParagraph = () => {
    editor.chain().focus().setParagraph().run();
  };

  const handleBulletList = () => {
    editor.chain().focus().toggleBulletList().run();
  };

  const handleOrderedList = () => {
    editor.chain().focus().toggleOrderedList().run();
  };

  const handleTaskList = () => {
    editor.chain().focus().toggleTaskList().run();
  };

  // Get current heading level for icon display
  const getHeadingIcon = () => {
    if (editor.isActive("heading", { level: 1 })) return <Heading1 className="h-4 w-4" />;
    if (editor.isActive("heading", { level: 2 })) return <Heading2 className="h-4 w-4" />;
    if (editor.isActive("heading", { level: 3 })) return <Heading3 className="h-4 w-4" />;
    return <Type className="h-4 w-4" />;
  };

  // Get current list icon
  const getListIcon = () => {
    if (editor.isActive("orderedList")) return <ListOrdered className="h-4 w-4" />;
    if (editor.isActive("taskList")) return <CheckSquare className="h-4 w-4" />;
    return <List className="h-4 w-4" />;
  };

  return (
    <div className="border-b">
      <div className="flex items-center gap-1 px-2 py-3 pl-14 md:pl-2 md:justify-center overflow-x-auto scrollbar-hide">
        {/* Undo / Redo */}
        <Button
          variant="ghost"
          size="icon"
          className={btn(false)}
          disabled={!editor.can().undo()}
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo className="h-4 w-4" />
        </Button>

      <Button
        variant="ghost"
        size="icon"
        className={btn(false)}
        disabled={!editor.can().redo()}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <Redo className="h-4 w-4" />
      </Button>

      {/* Headings */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            className={btn(editor.isActive("heading"))}
          >
            {getHeadingIcon()}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            editor.commands.focus();
          }}
        >
          <DropdownMenuItem
            onSelect={() => handleParagraph()}
          >
            <Type className="mr-2 h-4 w-4" />
            Normal text
          </DropdownMenuItem>
          {[1, 2, 3].map((level) => (
            <DropdownMenuItem
              key={level}
              onSelect={() => handleHeading(level)}
            >
              {level === 1 && <Heading1 className="mr-2 h-4 w-4" />}
              {level === 2 && <Heading2 className="mr-2 h-4 w-4" />}
              {level === 3 && <Heading3 className="mr-2 h-4 w-4" />}
              Heading {level}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Lists */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            className={btn(editor.isActive("bulletList") || editor.isActive("orderedList") || editor.isActive("taskList"))}
          >
            {getListIcon()}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            editor.commands.focus();
          }}
        >
          <DropdownMenuItem onSelect={handleParagraph}>
            <Type className="mr-2 h-4 w-4" />
            Normal text
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={handleBulletList}>
            <List className="mr-2 h-4 w-4" />
            Bullet list
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={handleOrderedList}>
            <ListOrdered className="mr-2 h-4 w-4" />
            Ordered list
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={handleTaskList}>
            <CheckSquare className="mr-2 h-4 w-4" />
            Task list
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Inline marks */}
      <Button
        variant="ghost"
        size="icon"
        className={btn(editor.isActive("bold"))}
        onClick={handleBold}
        onMouseDown={(e) => e.preventDefault()}
      >
        <Bold className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={btn(editor.isActive("italic"))}
        onClick={handleItalic}
        onMouseDown={(e) => e.preventDefault()}
      >
        <Italic className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={btn(editor.isActive("underline"))}
        onClick={handleUnderline}
        onMouseDown={(e) => e.preventDefault()}
      >
        <UnderlineIcon className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={btn(editor.isActive("highlight"))}
        onClick={handleHighlight}
        onMouseDown={(e) => e.preventDefault()}
      >
        <Highlighter className="h-4 w-4" />
      </Button>

      {/* Sub / Super (mutually exclusive) */}
      <Button
        variant="ghost"
        size="icon"
        className={btn(editor.isActive("subscript"))}
        onClick={handleSubscript}
        onMouseDown={(e) => e.preventDefault()}
      >
        <SubIcon className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={btn(editor.isActive("superscript"))}
        onClick={handleSuperscript}
        onMouseDown={(e) => e.preventDefault()}
      >
        <SupIcon className="h-4 w-4" />
      </Button>

      {/* Link
      <Button
        variant="ghost"
        size="icon"
        className={btn(editor.isActive("link"))}
        onClick={handleLink}
        onMouseDown={(e) => e.preventDefault()}
      >
        <LinkIcon className="h-4 w-4" />
      </Button> */}
      </div>
    </div>
  );
}
