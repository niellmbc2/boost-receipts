import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Placeholder: Implement OCR or LLM-based parsing here.
  res.status(200).json({ text: 'OCR result placeholder' })
}
