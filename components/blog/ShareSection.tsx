'use client'

import { memo, useState, useCallback } from 'react'


interface ShareSectionProps {
  shareUrl: string
  title: string
}

function ShareSectionContent({ shareUrl, title }: ShareSectionProps) {
  const [copied, setCopied] = useState(false)


  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = shareUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [shareUrl])

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">
      <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
        <i className="fas fa-link text-[#7B2FBE]"></i>
        Copy this article
      </h3>
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={handleCopyLink}
          className={`flex items-center gap-2 px-4 py-2 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 font-medium ${
            copied ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-700 hover:bg-gray-800'
          }`}
          aria-label="Copy link"
        >
          <i className={`fas ${copied ? 'fa-check' : 'fa-link'}`}></i>
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
      </div>
    </div>
  )
}

interface ShareSectionComponent extends React.FC<ShareSectionProps> {
  displayName?: string
}

const ShareSection = memo(ShareSectionContent) as ShareSectionComponent
ShareSection.displayName = 'ShareSection'

export default ShareSection
