'use client';

import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Linkedin, Github, Globe, GraduationCap, Award, AlertTriangle, Briefcase } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import type { ResumeData } from '@/lib/types';
import { getScoreColor } from '@/lib/utils';

interface ResumeIntelligencePanelProps {
  resumeData: ResumeData;
}

export function ResumeIntelligencePanel({ resumeData }: ResumeIntelligencePanelProps) {
  const qb = resumeData.resumeQualityBreakdown;
  const qualityMetrics = [
    { label: 'COMPLETENESS', value: qb.completeness },
    { label: 'CLARITY', value: qb.clarity },
    { label: 'ATS COMPATIBILITY', value: qb.atsCompatibility },
    { label: 'KEYWORD DENSITY', value: qb.keywordDensity },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h2 className="font-display font-bold text-xl text-orange">
        <span>◈</span> RESUME INTELLIGENCE
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Parsed Resume Data */}
        <Card variant="elevated" padding="md">
          <h3 className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-4">
            EXTRACTED FROM RESUME
          </h3>
          <div className="space-y-2.5">
            {[
              { icon: User, label: 'NAME', value: resumeData.name },
              { icon: Mail, label: 'EMAIL', value: resumeData.email },
              { icon: Phone, label: 'PHONE', value: resumeData.phone },
              { icon: MapPin, label: 'LOCATION', value: resumeData.location },
              { icon: Linkedin, label: 'LINKEDIN', value: resumeData.linkedinUrl, isLink: true },
              { icon: Github, label: 'GITHUB', value: resumeData.githubUrl, isLink: true, isCyan: true },
              { icon: Globe, label: 'PORTFOLIO', value: resumeData.portfolioUrl, isLink: true },
            ].map((field) => {
              const Icon = field.icon;
              return (
                <div key={field.label} className="flex items-center gap-2">
                  <Icon className="w-3 h-3 text-text-muted shrink-0" />
                  <span className="text-[10px] font-mono text-text-muted w-16 shrink-0">{field.label}</span>
                  {field.value ? (
                    field.isLink ? (
                      <a
                        href={field.value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-xs font-mono truncate ${field.isCyan ? 'text-cyan' : 'text-text-primary'} hover:underline`}
                      >
                        {field.value.replace(/^https?:\/\//, '')}
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-text-primary truncate">{field.value}</span>
                    )
                  ) : (
                    <span className="text-xs font-mono text-text-muted">—</span>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Card 2: Resume Skills */}
        <Card variant="elevated" padding="md">
          <h3 className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-4">
            SKILLS CLAIMED ON RESUME
          </h3>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {resumeData.skillsClaimedOnResume.map((skill) => (
              <Badge key={skill} variant="orange" size="sm">{skill}</Badge>
            ))}
          </div>
          <p className="text-[10px] font-mono text-text-muted">
            {resumeData.skillsClaimedOnResume.length} skills detected
          </p>
        </Card>

        {/* Card 3: Experience Timeline */}
        <Card variant="elevated" padding="md">
          <h3 className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-4">
            EXPERIENCE TIMELINE
          </h3>
          <div className="relative pl-4 space-y-4">
            <div className="absolute left-1 top-1 bottom-1 w-px bg-cyan/30" />
            {resumeData.workExperience.map((exp, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-3 top-1 w-2 h-2 rounded-full bg-cyan border border-base" />
                <div>
                  <p className="text-xs font-display font-semibold text-text-primary">{exp.company}</p>
                  <p className="text-[10px] text-text-secondary">{exp.title}</p>
                  <p className="text-[10px] font-mono text-text-muted">{exp.startDate} — {exp.endDate}</p>
                  <p className="text-[10px] text-text-secondary mt-1 leading-relaxed">{exp.keyResponsibility}</p>
                </div>
              </div>
            ))}
          </div>
          {resumeData.totalExperienceYears && (
            <p className="text-xs font-mono text-amber mt-4">
              {resumeData.totalExperienceYears} years total experience
            </p>
          )}
        </Card>

        {/* Card 4: Education & Certs */}
        <Card variant="elevated" padding="md">
          <h3 className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-4">
            EDUCATION & CERTS
          </h3>
          <div className="space-y-3">
            {resumeData.education.map((edu, i) => (
              <div key={i} className="flex items-start gap-2">
                <GraduationCap className="w-3.5 h-3.5 text-cyan mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-text-primary font-display">{edu.degree}</p>
                  <p className="text-[10px] text-text-secondary">{edu.institution}</p>
                  <p className="text-[10px] font-mono text-text-muted">
                    {edu.year}{edu.gpa ? ` · GPA: ${edu.gpa}` : ''}
                  </p>
                </div>
              </div>
            ))}

            {resumeData.certifications.length > 0 && (
              <>
                <div className="h-px bg-border-subtle my-2" />
                {resumeData.certifications.map((cert, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Award className="w-3.5 h-3.5 text-amber mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-text-primary font-display">{cert.name}</p>
                      <p className="text-[10px] text-text-muted font-mono">
                        {cert.issuer}{cert.year ? ` · ${cert.year}` : ''}
                      </p>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </Card>
      </div>

      {/* Resume Quality Score */}
      <Card variant="elevated" padding="md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-mono text-text-muted uppercase tracking-wider">
            RESUME QUALITY SCORE
          </h3>
          {qb.redFlagsCount > 0 && (
            <Badge variant="red" size="sm">
              <AlertTriangle className="w-3 h-3" />
              {qb.redFlagsCount} red flag{qb.redFlagsCount > 1 ? 's' : ''}
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {qualityMetrics.map((metric) => (
            <div key={metric.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-text-muted">{metric.label}</span>
                <span className="text-xs font-mono font-bold" style={{ color: getScoreColor(metric.value) }}>
                  {metric.value}
                </span>
              </div>
              <Progress value={metric.value} color={getScoreColor(metric.value)} />
            </div>
          ))}
        </div>

        {resumeData.redFlags.length > 0 && (
          <div className="mt-4 space-y-2">
            {resumeData.redFlags.map((flag, i) => (
              <div key={i} className="flex items-start gap-2 py-2 px-3 rounded-lg bg-red-dim/20 border border-red/20">
                <AlertTriangle className="w-3.5 h-3.5 text-red mt-0.5 shrink-0" />
                <p className="text-xs text-text-secondary">{flag}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </motion.section>
  );
}
