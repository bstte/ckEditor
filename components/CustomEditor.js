"use client";

import {
  ClassicEditor,
  Essentials,
  Paragraph,
  Heading,
  Bold,
  Italic,
  Link,
  List,
  Image,
  ImageToolbar,
  ImageUpload,
  Table,
  TableToolbar,
  SourceEditing,
  GeneralHtmlSupport,
  Base64UploadAdapter
} from 'ckeditor5';

class CustomEditor extends ClassicEditor { }

CustomEditor.builtinPlugins = [
  Essentials,
  Paragraph,
  Heading,
  Bold,
  Italic,
  Link,
  List,
  Image,
  ImageToolbar,
  ImageUpload,
  Table,
  TableToolbar,
  SourceEditing,
  GeneralHtmlSupport,
  Base64UploadAdapter
];

CustomEditor.defaultConfig = {
  toolbar: [
    "heading",
    "|",
    "bold",
    "italic",
    "link",
    "bulletedList",
    "numberedList",
    "|",
    "insertTable",
    "imageUpload",
    "|",
    "sourceEditing",
    "|",
    "undo",
    "redo"
  ],
  image: {
    toolbar: ["imageTextAlternative"]
  },
  table: {
    contentToolbar: ["tableColumn", "tableRow", "mergeTableCells"]
  },
  htmlSupport: {
    allow: [
      {
        name: /.*/,
        attributes: true,
        classes: true,
        styles: true
      }
    ]
  },
  licenseKey: 'GPL',
  language: "en"
};

export default CustomEditor;
