import { PageContainer } from '../components/common/PageContainer'
import { PageHeader } from '../components/common/PageHeader'
import { SectionCard } from '../components/common/SectionCard'
import { EmptyState } from '../components/common/EmptyState'

interface ModuleFoundationPageProps {
  title: string
  description: string
  module: string
}

export function ModuleFoundationPage({ title, description, module }: ModuleFoundationPageProps) {
  return (
    <PageContainer>
      <PageHeader title={title} description={description} breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: title }]} />
      <SectionCard>
        <EmptyState
          title={`${module} foundation is ready`}
          description="This admin foundation does not include module business workflows or sample records. Connect this feature to its protected Platform Owner API endpoints when implementing the module."
        />
      </SectionCard>
    </PageContainer>
  )
}
