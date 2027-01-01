'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { AuthCardHeader } from '@/components/auth/auth-card-header'
import { AuthSocialButtons } from '@/components/auth/auth-social-buttons'
import { BackButton } from '@/components/auth/back-button'
import { DmbLogo } from '@/components/ui/dmb-logo'

type AuthCardWrapperProps = {
  children: React.ReactNode
  headerLabel: string
  backButtonLabel: string
  backButtonHref: string
  showSocialButtons?: boolean
}

export const AuthCardWrapper = ({
  children,
  backButtonHref,
  backButtonLabel,
  showSocialButtons,
  headerLabel,
}: AuthCardWrapperProps) => {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-8">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link href="/" aria-label="Strona główna">
          <DmbLogo size={120} />
        </Link>
      </motion.div>

      <motion.div
        className="w-full"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
      >
        <Card className="w-full rounded-2xl bg-card/80 shadow-sm ring-1 ring-border">
          <CardHeader>
            <AuthCardHeader>{headerLabel}</AuthCardHeader>
          </CardHeader>

          <CardContent>{children}</CardContent>

          {showSocialButtons && (
            <CardFooter>
              <AuthSocialButtons />
            </CardFooter>
          )}

          <CardFooter>
            <BackButton label={backButtonLabel} href={backButtonHref} />
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  )
}
