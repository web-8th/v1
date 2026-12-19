'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

import {
  Button,
  Form,
  FormField,
  FormItem,
  FormMessage,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Spinner,
  Textarea,
} from '@/components/ui';
import { PageTitle } from '@/components/PageTitle';
import { Text } from '@/components/Text';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { canSendEmail, getRemainingCooldown, markEmailSent } from '@/lib/rateLimit';
import { cn } from '@/lib/utils';
import { getDelayClass } from '@/utils/animations';
import Image from 'next/image';
import Link from 'next/link';

const founders = [
  {
    name: 'Rin Meng',
    city: 'Kelowna, BC',
    href: 'https://www.linkedin.com/in/rinmeng/',
  },
  {
    name: 'Noah Stewart',
    city: 'Regina, SK',
    href: 'https://www.linkedin.com/in/nostew/',
  },
];

export default function ContactPage() {
  const { toast } = useToast();
  // Logged-in users (owners) skip the cooldown.
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [message, setMessage] = useState('');
  // Honeypot. Hidden from real users; bots that fill it get dropped server-side.
  const [website, setWebsite] = useState('');
  // Time trap: the server rejects submissions made too soon after the form loads.
  const renderedAt = useRef(0);
  useEffect(() => {
    renderedAt.current = performance.now();
  }, []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<{ formError: string }>({
    defaultValues: { formError: '' },
  });

  const formatCooldown = (milliseconds: number) => {
    if (milliseconds <= 0) return '0m';
    const totalSeconds = Math.ceil(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    if (minutes === 0) return `${seconds}s`;
    if (seconds === 0) return `${minutes}m`;
    return `${minutes}m ${seconds}s`;
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    form.clearErrors('formError');

    if (!name.trim() || !email.trim() || !message.trim()) {
      form.setError('formError', {
        message: 'Please share your name, email, and a message.',
      });
      return;
    }

    if (!user && !canSendEmail()) {
      const remaining = getRemainingCooldown();
      form.setError('formError', {
        message: `Please wait ${formatCooldown(remaining)} before sending again.`,
      });
      return;
    }

    const submittedAt = performance.now();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          businessName: businessName.trim() || undefined,
          budgetRange: budgetRange || undefined,
          message: message.trim(),
          website,
          formElapsedMs: Math.round(submittedAt - renderedAt.current),
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || 'Failed to send message.');
      }

      if (!user) markEmailSent();
      toast.success('Thanks for reaching out. We will get back to you soon.');
      form.clearErrors('formError');
      setName('');
      setEmail('');
      setBusinessName('');
      setBudgetRange('');
      setMessage('');
      setWebsite('');
      renderedAt.current = submittedAt;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to send message.';
      form.setError('formError', { message: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageTitle lines={["Let's build", 'something', 'together']}>
        A full brief or just an idea, we&apos;d love to hear from you. We&apos;ll reply
        with a clear next step.
      </PageTitle>

      <section
        className='page-x grid grid-cols-1 gap-16 py-16 lg:grid-cols-[2fr_1fr] lg:py-24'
      >
        <div className={cn('fade-in-from-bottom min-w-0', getDelayClass(3))}>
          <Form {...form}>
            <div className='space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='name'>Name</Label>
                <Input
                  id='name'
                  autoComplete='name'
                  className='h-11'
                  value={name}
                  placeholder='John Doe'
                  onChange={(event) => setName(event.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='email'>Email</Label>
                <Input
                  id='email'
                  autoComplete='email'
                  className='h-11'
                  type='email'
                  value={email}
                  placeholder='john@example.com'
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='businessName'>Business name (optional)</Label>
                <Input
                  id='businessName'
                  autoComplete='organization'
                  className='h-11'
                  value={businessName}
                  placeholder='Acme Inc.'
                  onChange={(event) => setBusinessName(event.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='budgetRange'>Budget range (optional)</Label>
                <Select value={budgetRange} onValueChange={setBudgetRange}>
                  <SelectTrigger
                    id='budgetRange'
                    className='w-full data-[size=default]:h-11'
                  >
                    <SelectValue placeholder='Select a range' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='non-profit'>I&apos;m a non-profit</SelectItem>
                    <SelectItem value='under-2k'>Under $250</SelectItem>
                    <SelectItem value='2k-5k'>$250 - $500</SelectItem>
                    <SelectItem value='5k-10k'>$500 - $1,000</SelectItem>
                    <SelectItem value='10k-plus'>$1,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className='space-y-2'>
                <Label htmlFor='message'>Message</Label>
                <Textarea
                  id='message'
                  value={message}
                  placeholder='What does your business need?'
                  onChange={(event) => setMessage(event.target.value)}
                  rows={6}
                />
              </div>

              {/* Honeypot. Moved offscreen rather than display:none, since some bots
                    skip hidden inputs. Hidden from screen readers and keyboard focus. */}
              <div
                aria-hidden='true'
                className='absolute -left-[9999px] h-px w-px overflow-hidden'
              >
                <Label htmlFor='website'>Website</Label>
                <Input
                  id='website'
                  name='website'
                  tabIndex={-1}
                  autoComplete='off'
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <FormField
                name='formError'
                render={() => (
                  <FormItem>
                    <FormMessage className='fade-in-from-bottom' />
                  </FormItem>
                )}
              />

              <div className='flex'>
                <Button
                  onClick={handleSubmit}
                  className='font-display h-12 w-full rounded-full px-7 text-base
                    font-bold sm:w-auto'
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                  {isSubmitting && <Spinner />}
                </Button>
              </div>
            </div>
          </Form>
        </div>

        <div className={cn('fade-in-from-bottom', getDelayClass(4))}>
          <Text variant='hd-lg' as='h2'>
            Find us on LinkedIn
          </Text>
          <ul className='mt-4 border-t'>
            {founders.map((founder) => (
              <li key={founder.href} className='border-b'>
                <Link
                  href={founder.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='group flex items-center gap-4 py-4'
                >
                  <Image
                    src='/icons/linkedin-linked-in-svgrepo-com.svg'
                    alt=''
                    className='size-8 dark:invert'
                    width={32}
                    height={32}
                  />
                  <span>
                    <span
                      className='font-display block text-lg font-bold underline-offset-4
                        group-hover:underline'
                    >
                      {founder.name}
                    </span>
                    <span className='text-muted-foreground'>{founder.city}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
