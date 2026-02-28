'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { FiPhone, FiMail, FiMapPin, FiClock, FiUpload, FiTrash2, FiFile, FiLoader } from 'react-icons/fi'
import { useRAGKnowledgeBase, validateFile } from '@/lib/ragKnowledgeBase'

const RAG_ID = '69a2b9f6f572c99c0ffbef1d'

const PRODUCT_OPTIONS = [
  'BTO-22 Concertina Razor Wire',
  'BTO-30 Concertina Razor Wire',
  'CBT-65 Concertina Wire Coil',
  'Hexagonal Chicken Mesh - Light',
  'Hexagonal Chicken Mesh - Heavy',
  'PVC Coated Chicken Mesh',
  'Custom / Other',
]

interface FormData {
  companyName: string
  contactPerson: string
  email: string
  phone: string
  productType: string
  quantity: string
  requirements: string
}

interface FormErrors {
  companyName?: string
  contactPerson?: string
  email?: string
  phone?: string
  productType?: string
  quantity?: string
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    productType: '',
    quantity: '',
    requirements: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [uploadMsg, setUploadMsg] = useState('')
  const [uploadErr, setUploadErr] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const { documents, loading: kbLoading, error: kbError, fetchDocuments, uploadDocument, removeDocuments } = useRAGKnowledgeBase()

  useEffect(() => {
    fetchDocuments(RAG_ID)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required'
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.productType) newErrors.productType = 'Please select a product'
    if (!formData.quantity.trim()) newErrors.quantity = 'Quantity is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {
    if (!validateForm()) return
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200))
    setSubmitting(false)
    setSubmitSuccess(true)
    setFormData({ companyName: '', contactPerson: '', email: '', phone: '', productType: '', quantity: '', requirements: '' })
    setErrors({})
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const validation = validateFile(file)
    if (!validation.valid) {
      setUploadErr(validation.error ?? 'Invalid file')
      setUploadMsg('')
      return
    }
    setUploadErr('')
    setUploadMsg('')
    const result = await uploadDocument(RAG_ID, file)
    if (result.success) {
      setUploadMsg(`"${file.name}" uploaded successfully`)
      setUploadErr('')
    } else {
      setUploadErr(result.error ?? 'Upload failed')
    }
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleDeleteDoc = async (fileName: string) => {
    await removeDocuments(RAG_ID, [fileName])
  }

  return (
    <section id="contact" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Request a Quote</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground" style={{ lineHeight: 1.65 }}>
            Fill out the form below and our team will get back to you within 24 hours
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Card className="border border-border/60 bg-card shadow-md">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Quote Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {submitSuccess && (
                  <div className="rounded-lg border border-green-300 bg-green-50 p-4 text-sm text-green-800">
                    Thank you! Your quote request has been submitted. Our team will contact you within 24 hours.
                  </div>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input id="companyName" placeholder="Your company" value={formData.companyName} onChange={(e) => setFormData((prev) => ({ ...prev, companyName: e.target.value }))} className="mt-1" />
                    {errors.companyName && <p className="mt-1 text-xs text-destructive">{errors.companyName}</p>}
                  </div>
                  <div>
                    <Label htmlFor="contactPerson">Contact Person *</Label>
                    <Input id="contactPerson" placeholder="Your name" value={formData.contactPerson} onChange={(e) => setFormData((prev) => ({ ...prev, contactPerson: e.target.value }))} className="mt-1" />
                    {errors.contactPerson && <p className="mt-1 text-xs text-destructive">{errors.contactPerson}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="you@company.com" value={formData.email} onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} className="mt-1" />
                    {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" type="tel" placeholder="+91-XXXX-XXXXXX" value={formData.phone} onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))} className="mt-1" />
                    {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
                  </div>
                </div>
                <div>
                  <Label>Product Type *</Label>
                  <Select value={formData.productType} onValueChange={(v) => setFormData((prev) => ({ ...prev, productType: v }))}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select a product" /></SelectTrigger>
                    <SelectContent>
                      {PRODUCT_OPTIONS.map((p) => (<SelectItem key={p} value={p}>{p}</SelectItem>))}
                    </SelectContent>
                  </Select>
                  {errors.productType && <p className="mt-1 text-xs text-destructive">{errors.productType}</p>}
                </div>
                <div>
                  <Label htmlFor="quantity">Quantity *</Label>
                  <Input id="quantity" placeholder="e.g. 500 coils" value={formData.quantity} onChange={(e) => setFormData((prev) => ({ ...prev, quantity: e.target.value }))} className="mt-1" />
                  {errors.quantity && <p className="mt-1 text-xs text-destructive">{errors.quantity}</p>}
                </div>
                <div>
                  <Label htmlFor="requirements">Special Requirements</Label>
                  <Textarea id="requirements" placeholder="Custom dimensions, coating, packing requirements..." value={formData.requirements} onChange={(e) => setFormData((prev) => ({ ...prev, requirements: e.target.value }))} rows={4} className="mt-1" />
                </div>
                <Button onClick={handleSubmit} disabled={submitting} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  {submitting ? (<><FiLoader className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>) : 'Submit Quote Request'}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <Card className="border border-border/60 bg-card shadow-md">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><FiPhone className="h-4 w-4" /></div>
                  <div><p className="text-xs text-muted-foreground">Phone</p><p className="text-sm font-medium text-foreground">+91-XXXX-XXXXXX</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><FiMail className="h-4 w-4" /></div>
                  <div><p className="text-xs text-muted-foreground">Email</p><p className="text-sm font-medium text-foreground">sales@concertwire.com</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><FiMapPin className="h-4 w-4" /></div>
                  <div><p className="text-xs text-muted-foreground">Address</p><p className="text-sm font-medium text-foreground">Manufacturing Unit, Industrial Area, India</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><FiClock className="h-4 w-4" /></div>
                  <div><p className="text-xs text-muted-foreground">Business Hours</p><p className="text-sm font-medium text-foreground">Mon-Sat, 9AM-6PM IST</p></div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 bg-card shadow-md">
              <CardHeader>
                <CardTitle className="text-sm font-semibold">Knowledge Base Management</CardTitle>
                <p className="text-xs text-muted-foreground">Upload product catalogs, spec sheets, or company documents to enhance AI assistant responses</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <input ref={fileInputRef} type="file" accept=".pdf,.docx,.txt" onChange={handleFileUpload} className="hidden" id="kb-upload" />
                  <Button variant="outline" size="sm" className="w-full border-primary/40 text-primary" onClick={() => fileInputRef.current?.click()} disabled={kbLoading}>
                    {kbLoading ? <FiLoader className="mr-2 h-3.5 w-3.5 animate-spin" /> : <FiUpload className="mr-2 h-3.5 w-3.5" />}
                    Upload Document
                  </Button>
                  <p className="mt-1 text-xs text-muted-foreground">Supported: PDF, DOCX, TXT</p>
                </div>
                {uploadMsg && <p className="text-xs text-green-700">{uploadMsg}</p>}
                {uploadErr && <p className="text-xs text-destructive">{uploadErr}</p>}
                {kbError && <p className="text-xs text-destructive">{kbError}</p>}
                {Array.isArray(documents) && documents.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-foreground">Uploaded Documents</p>
                    {documents.map((doc) => (
                      <div key={doc.fileName} className="flex items-center justify-between rounded-md border border-border/40 bg-muted/50 px-3 py-2">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <FiFile className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          <span className="truncate text-xs text-foreground">{doc.fileName}</span>
                          {doc.status && <Badge variant="secondary" className="text-[10px]">{doc.status}</Badge>}
                        </div>
                        <button onClick={() => handleDeleteDoc(doc.fileName)} className="ml-2 shrink-0 text-destructive/70 transition-colors hover:text-destructive" aria-label="Delete">
                          <FiTrash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
