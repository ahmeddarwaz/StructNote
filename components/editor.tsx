'use client'

import { useMemo } from "react"
import { PartialBlock } from '@blocknote/core'
import { BlockNoteView } from "@blocknote/mantine"
import { useCreateBlockNote } from "@blocknote/react"
import "@blocknote/mantine/style.css"
import "@mantine/core/styles.css";
import { useTheme } from "next-themes"
import { useEdgeStore } from "@/lib/edgestore"

interface EditorProps{
  onChange:(value:string) => void
  initialContent?:string
  editable?:boolean
}

function Editor ({onChange,initialContent,editable}:EditorProps) {

  const {resolvedTheme} = useTheme()
  const {edgestore} = useEdgeStore()

  const handleUpload = async (file:File) => {
    const response = await edgestore.publicFiles.upload({file})
    return response.url
  }

  const parsedContent = useMemo(() => {
    if (!initialContent) return undefined
    try {
      return JSON.parse(initialContent) as PartialBlock[]
    } catch {
      return undefined
    }
  }, [initialContent])

  const editor = useCreateBlockNote({
    editable,
    initialContent: parsedContent,
    uploadFile: handleUpload
  })

  return (
    <BlockNoteView
      editor={editor}
      theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
      editable={editable}
      onChange={() => {
        if (!editable) return
        onChange(JSON.stringify(editor.topLevelBlocks, null, 2))
      }}
    />
  )
}

export default Editor