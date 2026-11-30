import { Download, FlaskConical, Settings2 } from 'lucide-react'
import { LessonCard } from '../components/LessonCard'
import { ProgressBar } from '../components/ProgressBar'
import { ResetProgressDialog } from '../components/ResetProgressDialog'
import { SignalFlow } from '../components/SignalFlow'
import { lessonGroups, lessons } from '../data/lessons'
import { useProgress } from '../hooks/useProgress'
import { Link } from 'react-router-dom'
import { useMnistCourse } from '../lessons/mnistIntegrated/CourseSession'

const learningMaterials = [
  { title: '인공신경망', file: 'ann.pdf', download: '인공신경망.pdf', bytes: 246366 },
  { title: '역전파 숫자 예제', file: 'backprop-numeric-examples.pdf', download: '역전파_숫자예제.pdf', bytes: 445093 },
] as const

const foundationMaterials = [
  {
    id: 'ann-guide',
    title: '인공신경망, 처음부터 차근차근',
    description: '기계학습과 연결해서 이해하는 쉬운 안내서',
    pages: 8,
    file: 'ann_first_steps.pdf',
    download: '인공신경망_처음부터_차근차근.pdf',
  },
  {
    id: 'ann-practice',
    title: '순전파·손실함수·역전파 계산 연습',
    description: '그림으로 푸는 10문제와 단계별 해설',
    pages: 20,
    file: 'ann_forward_loss_backprop_10.pdf',
    download: '순전파_손실함수_역전파_계산연습_10문제.pdf',
  },
] as const

export function HomePage() {
  const { progress, summary } = useProgress()
  const course = useMnistCourse()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <FlaskConical size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-black tracking-tight text-slate-950">
                Deep Learning Lab
              </p>
              <p className="text-sm text-slate-600">신경망의 원리로 배우는 딥러닝</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b border-slate-200 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.11),transparent_38%),radial-gradient(circle_at_80%_20%,rgba(6,182,212,0.10),transparent_30%)]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center lg:px-8">
            <div className="min-w-0">
              <p className="text-sm font-bold tracking-[0.16em] text-indigo-600">
                고등학교 인공지능 기초
              </p>
              <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Deep Learning Lab
              </h1>
              <p className="mt-4 text-lg leading-8 text-slate-600 sm:text-xl">
                신경망의 원리로 배우는 딥러닝
              </p>
              <div className="mt-8 max-w-2xl">
                <SignalFlow />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_55px_-35px_rgba(30,41,59,0.55)]">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-600">전체 진행률</p>
                  <p className="mt-1 text-3xl font-black tabular-nums text-slate-950">
                    {summary.completedLessons}
                    <span className="mx-2 text-lg font-semibold text-slate-400">/</span>
                    {summary.totalLessons}
                    <span className="ml-2 text-sm font-semibold text-slate-600">차시 완료</span>
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <ProgressBar
                  value={summary.percentage}
                  label="전체 차시 완료율"
                  showValue={false}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <section aria-labelledby="learning-materials-title" className="mb-10">
            <h2 id="learning-materials-title" className="mb-4 text-xl font-black text-slate-950">
              학습자료 다운로드
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {learningMaterials.map((material) => (
                <div key={material.file} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                  <h3 className="font-bold text-slate-950">{material.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    PDF · {(material.bytes / 1000).toFixed(1)} KB
                  </p>
                  <a
                    href={`${import.meta.env.BASE_URL}downloads/${material.file}`}
                    download={material.download}
                    className="mt-3 inline-flex min-h-12 w-full min-w-0 max-w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-1 text-sm font-semibold leading-5 text-white shadow-sm transition-[color,background-color,box-shadow,transform] duration-150 hover:bg-indigo-700 active:translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 motion-reduce:transition-none"
                  >
                    <Download size={18} className="shrink-0" aria-hidden="true" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{material.title} PDF 다운로드</span>
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10 rounded-2xl border border-indigo-200 bg-indigo-50 p-5" aria-labelledby="mnist-integrated-home">
            <h2 id="mnist-integrated-home" className="text-xl font-black">7·8차시 · 50분 손글씨 인식 통합 실습</h2>
            <p className="mt-2 leading-7">사진 준비 → 실제 학습 → Test 평가 → 내 손글씨 예측을 한 모델로 이어 갑니다.</p>
            <p className="mt-2 font-bold">{course.record.completedAt ? '통합 실습 완료' : `통합 필수 활동 ${course.requirements.filter((item) => item.ready).length}/${course.requirements.length}`}</p>
            {course.record.legacyCompletedAt && <p className="mt-1 text-sm leading-6 text-slate-600">이전 계산 중심 통합 실습 완료 기록은 보존됩니다. 위 표시는 새 과정·이유 활동 기준입니다.</p>}
            <p className="mt-1 text-sm leading-6 text-slate-600">위 전체 진행률은 기존 차시 기록입니다. 새 통합 실습의 완료는 별도로 보존하며 기존 기록을 자동으로 바꾸지 않습니다.</p>
            <div className="mt-4 flex flex-wrap gap-3">{(['07', '08'] as const).map((id) => <Link key={id} to={`/lesson/${id}`} className="inline-flex min-h-12 items-center rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">{id === '07' ? '7차시 · 입력과 예측' : '8차시 · 학습과 평가'}</Link>)}</div>
          </section>

          {lessonGroups.map((group, groupIndex) => {
            const groupLessons = lessons.filter((lesson) => lesson.group === group.id)
            return (
              <section
                key={group.id}
                aria-labelledby={`group-${group.id}`}
                className={groupIndex === 0 ? '' : 'mt-14 border-t border-slate-200 pt-12'}
              >
                <div className="mb-6 max-w-3xl">
                  <p className="text-sm font-bold text-cyan-700">
                    영역 {String(groupIndex + 1).padStart(2, '0')}
                  </p>
                  <h2
                    id={`group-${group.id}`}
                    className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl"
                  >
                    {group.title}
                  </h2>
                  <p className="mt-2 leading-7 text-slate-600">{group.description}</p>
                </div>
                {group.id === 'foundations' && (
                  <div className="mb-6 space-y-4">
                    {foundationMaterials.map((material) => (
                      <aside
                        key={material.id}
                        aria-labelledby={`${material.id}-title`}
                        className="flex flex-col gap-4 rounded-2xl border border-indigo-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                      >
                        <div className="min-w-0">
                          <h3 id={`${material.id}-title`} className="text-lg font-bold text-slate-950">
                            {material.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-slate-600">
                            {material.description}{' '}
                            <span className="whitespace-nowrap">· PDF {material.pages}쪽</span>
                          </p>
                        </div>
                        <a
                          href={`${import.meta.env.BASE_URL}materials/${material.file}`}
                          download={material.download}
                          aria-label={`${material.title} PDF 다운로드`}
                          className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto"
                        >
                          <Download size={18} aria-hidden="true" />
                          PDF 다운로드
                        </a>
                      </aside>
                    ))}
                  </div>
                )}
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {groupLessons.map((lesson) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      progress={progress[lesson.id]}
                    />
                  ))}
                </div>
              </section>
            )
          })}

          <section
            className="mt-14 flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between"
            aria-labelledby="learning-settings-title"
          >
            <div>
              <div className="flex items-center gap-2 text-slate-900">
                <Settings2 size={18} aria-hidden="true" />
                <h2 id="learning-settings-title" className="font-bold">
                  학습 설정
                </h2>
              </div>
              <p className="mt-1 text-sm leading-6 text-slate-600">
            현재 주소에 저장된 학습 진행, 실습 답안·선택과 실험 기록을 관리합니다.
              </p>
            </div>
            <ResetProgressDialog />
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-slate-500 sm:px-6 lg:px-8">
          Deep Learning Lab · 학생용 고등학교 교육 웹앱
        </div>
      </footer>
    </div>
  )
}
