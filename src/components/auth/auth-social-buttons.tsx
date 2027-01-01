'use client'

import { FcGoogle } from 'react-icons/fc'
import { FaFacebook } from 'react-icons/fa'
import { FaGithub } from 'react-icons/fa6'
import { signIn } from 'next-auth/react'

import { Button } from '@/components/ui/button'
import { DEFAULT_LOGIN_REDIRECT } from '@/routes'

enum SocialProvider {
  GOOGLE = 'google',
  GITHUB = 'github',
  FACEBOOK = 'facebook',
}

export const AuthSocialButtons = () => {
  const handleClick = (provider: 'google' | 'github' | 'facebook') => {
    signIn(provider, {
      redirectTo: DEFAULT_LOGIN_REDIRECT,
    })
  }

  return (
    <div className={'flex items-center w-full gap-x-2'}>
      <Button
        size={'lg'}
        className={'w-full px-1'}
        variant={'outline'}
        onClick={() => handleClick(SocialProvider.GOOGLE)}
        aria-label={'Zaloguj przez Google'}
      >
        <FcGoogle className={'h-5 w-5'} />
      </Button>

      <Button
        size={'lg'}
        className={'w-full px-1'}
        variant={'outline'}
        onClick={() => handleClick(SocialProvider.GITHUB)}
        aria-label={'Zaloguj przez GitHub'}
      >
        <FaGithub className={'h-5 w-5'} />
      </Button>

      <Button
        size={'lg'}
        className={'w-full px-1'}
        variant={'outline'}
        onClick={() => handleClick(SocialProvider.FACEBOOK)}
        aria-label={'Zaloguj przez Facebook'}
      >
        <FaFacebook className={'h-5 w-5'} />
      </Button>
    </div>
  )
}
