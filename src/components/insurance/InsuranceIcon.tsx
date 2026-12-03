import { Icon } from '@/components/icons/Icon'
import { type IconName, icons } from '@/components/icons/icons'
import { type IconExtra, type IconGroup, insuranceIconStories } from '@/data/insurance-icon-stories'
import { splitSubpaths } from '@/lib/svg-path'

interface InsuranceIconProps {
  name: IconName
  className?: string
}

function renderExtras(extras: readonly IconExtra[] | undefined) {
  return extras?.map(({ className, d }) => <path key={d} className={className} d={d} />)
}

function renderGroup(group: IconGroup, subpaths: readonly string[]) {
  return (
    <g key={group.className + group.subpaths.join()} className={group.className}>
      {group.subpaths.map((index) => {
        const d = subpaths[index]

        return d ? <path key={index} d={d} /> : null
      })}
      {renderExtras(group.extras)}
      {group.children?.map((child) => renderGroup(child, subpaths))}
    </g>
  )
}

export function InsuranceIcon({ name, className }: InsuranceIconProps) {
  const story = insuranceIconStories[name]

  if (!story) {
    return <Icon name={name} className={className} />
  }

  const subpaths = icons[name].paths.flatMap(splitSubpaths)

  return (
    <Icon name={name} className={className}>
      {story.groups.map((group) => renderGroup(group, subpaths))}
      {renderExtras(story.extras)}
    </Icon>
  )
}
