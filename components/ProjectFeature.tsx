import type { CSSProperties } from 'react';
import { SquareArrowOutUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui';
import { Reveal } from '@/components/Reveal';
import { Text } from '@/components/Text';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/utils';

const FRAME = 3 / 4; // frame height as a share of its width
const MAX_TRAVEL = 0.9; // how much of the page slides by, in the same unit

/**
 * A client site that scrolls itself inside the frame as the visitor scrolls past. The
 * movement is the `site-scroll` class in globals.css, so no script runs while scrolling.
 */
export function ProjectFeature({
  project,
  flip = false,
  full = false,
}: {
  project: Project;
  flip?: boolean;
  /** Show the whole story instead of the summary. */
  full?: boolean;
}) {
  const ratio = project.image.height / project.image.width;
  const travel = (Math.min(ratio - FRAME, MAX_TRAVEL) / ratio) * 100;

  return (
    <article className='grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12'>
      <div
        className={cn(
          'site-frame group aspect-4/3 overflow-hidden rounded-lg border lg:col-span-7',
          flip && 'lg:order-last'
        )}
      >
        <div
          className='site-scroll'
          style={{ '--travel': `${-travel}%` } as CSSProperties}
        >
          <Image
            src={project.image.src}
            alt={`The ${project.title} website`}
            width={project.image.width}
            height={project.image.height}
            sizes='(min-width: 1280px) 720px, (min-width: 1024px) 56vw, 100vw'
            className='block h-auto w-full transition-transform duration-500
              group-hover:scale-[1.03]'
          />
        </div>
      </div>
      <Reveal className='min-w-0 lg:col-span-5'>
        <h3
          className='font-display text-2xl font-extrabold font-stretch-[112%] lg:text-3xl'
        >
          {project.title}
        </h3>
        <Text size='lg' className='mt-2 font-medium'>
          {project.result}
        </Text>
        <Text variant='muted' className='mt-4'>
          {full ? project.description : project.summary}
        </Text>
        <Text variant='muted' size='sm' className='mt-4'>
          {project.tags.join(', ')}
        </Text>
        <Button asChild variant='outline' className='mt-6 h-11 rounded-full px-5'>
          <Link href={project.url} target='_blank' rel='noopener'>
            Visit {new URL(project.url).hostname.replace('www.', '')}
            <SquareArrowOutUpRight />
          </Link>
        </Button>
      </Reveal>
    </article>
  );
}
