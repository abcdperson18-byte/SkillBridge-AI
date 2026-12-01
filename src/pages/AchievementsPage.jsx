import React from 'react';
import { Award, CheckCircle2, Flame, Lock, Medal, Trophy, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BADGE_DEFINITIONS, DAILY_CHALLENGES, PEER_LEADERBOARD } from '../data/projectsData';
import SkillIcon from '../components/SkillIcon';

export default function AchievementsPage() {
  const { state, derivedMetrics, claimChallenge, navigate } = useApp();
  const { levelInfo } = derivedMetrics;

  const leaderboardEntries = [
    ...PEER_LEADERBOARD,
    {
      id: 'you',
      name: `${state.profile.name} (You)`,
      role: state.profile.careerGoal || 'SkillBridge Learner',
      xp: state.xp,
      streak: state.streak,
      badges: state.unlockedBadges.length,
      isCurrentUser: true,
    },
  ].sort((a, b) => b.xp - a.xp);

  const yourRank = leaderboardEntries.findIndex((e) => e.isCurrentUser) + 1;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Level & Streak Hero */}
      <section className="hc-card rounded-3xl border border-brand-100 bg-gradient-to-r from-brand-700 via-brand-600 to-ocean-600 p-6 sm:p-8 text-white shadow-soft">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
              <Trophy className="h-3.5 w-3.5 text-amber-300" />
              <span>Level {levelInfo.level} · {levelInfo.title}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {state.xp} Total XP · Rank #{yourRank} on Leaderboard
            </h2>
            <div className="space-y-1.5 max-w-lg">
              <div className="flex justify-between text-xs font-semibold text-white/90">
                <span>Progress to {levelInfo.next ? `Level ${levelInfo.next.level} (${levelInfo.next.title})` : 'Max Rank'}</span>
                <span>{levelInfo.progressPct}%</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-amber-300 transition-all duration-500"
                  style={{ width: `${levelInfo.progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/15 p-4 text-center border border-white/20">
              <Flame className="mx-auto h-6 w-6 text-amber-300 mb-1" />
              <p className="font-display text-2xl font-extrabold">{state.streak}</p>
              <p className="text-[11px] text-white/85">Day Streak</p>
            </div>
            <div className="rounded-2xl bg-white/15 p-4 text-center border border-white/20">
              <Award className="mx-auto h-6 w-6 text-emerald-300 mb-1" />
              <p className="font-display text-2xl font-extrabold">{state.unlockedBadges.length}</p>
              <p className="text-[11px] text-white/85">Badges</p>
            </div>
            <div className="rounded-2xl bg-white/15 p-4 text-center border border-white/20">
              <Zap className="mx-auto h-6 w-6 text-cyan-200 mb-1" />
              <p className="font-display text-2xl font-extrabold">{state.completedProjectIds.length}</p>
              <p className="text-[11px] text-white/85">Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Learning Challenges */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold">Daily Learning Challenges</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {DAILY_CHALLENGES.map((ch) => {
            const eligible = ch.check(state);
            const claimed = state.claimedChallenges.includes(ch.id);
            return (
              <div
                key={ch.id}
                className="hc-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-card space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                      +{ch.xpReward} XP
                    </span>
                    {claimed ? (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4" /> Claimed
                      </span>
                    ) : eligible ? (
                      <span className="text-xs font-bold text-brand-700">Ready to Claim!</span>
                    ) : (
                      <span className="text-xs font-medium text-slate-400">In Progress</span>
                    )}
                  </div>
                  <h4 className="font-display text-base font-bold">{ch.title}</h4>
                  <p className="hc-muted text-xs text-slate-600">{ch.description}</p>
                </div>

                {claimed ? (
                  <button
                    type="button"
                    disabled
                    className="w-full rounded-xl bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700"
                  >
                    Reward Collected ✓
                  </button>
                ) : eligible ? (
                  <button
                    type="button"
                    onClick={() => claimChallenge(ch)}
                    className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-ocean-600 py-2.5 text-xs font-bold text-white hover:opacity-95"
                  >
                    Claim +{ch.xpReward} XP
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('courses')}
                    className="w-full rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Go Complete Task →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Badges & Leaderboard Grid */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Badges */}
        <div className="lg:col-span-7 space-y-3">
          <h3 className="font-display text-lg font-bold">
            Achievement Badges ({state.unlockedBadges.length}/{BADGE_DEFINITIONS.length})
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {BADGE_DEFINITIONS.map((badge) => {
              const unlocked = state.unlockedBadges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`hc-card rounded-2xl border p-4 transition flex items-start gap-3.5 ${
                    unlocked
                      ? 'border-brand-200 bg-white shadow-card'
                      : 'border-slate-200 bg-slate-100/70 opacity-75'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white ${
                      unlocked ? `bg-gradient-to-br ${badge.color}` : 'bg-slate-400'
                    }`}
                  >
                    {unlocked ? <SkillIcon name={badge.icon} className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-display text-sm font-bold">{badge.title}</h4>
                      <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                        +{badge.xpBonus} XP
                      </span>
                    </div>
                    <p className="hc-muted text-xs text-slate-600">{badge.description}</p>
                    <p className="text-[11px] font-semibold text-slate-500">
                      {unlocked ? 'Unlocked ✓' : `Unlock: ${badge.conditionText}`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <Medal className="h-5 w-5 text-amber-500" />
            <span>Community Leaderboard</span>
          </h3>
          <div className="hc-card rounded-3xl border border-slate-200 bg-white p-4 shadow-card space-y-2">
            {leaderboardEntries.map((entry, idx) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-xs transition ${
                  entry.isCurrentUser
                    ? 'bg-gradient-to-r from-brand-600 to-ocean-600 text-white font-bold shadow-sm'
                    : 'bg-slate-50 text-slate-800'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold ${
                      entry.isCurrentUser
                        ? 'bg-white text-brand-700'
                        : idx === 0
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-bold">{entry.name}</p>
                    <p
                      className={`truncate text-[11px] ${
                        entry.isCurrentUser ? 'text-white/85' : 'text-slate-500'
                      }`}
                    >
                      {entry.role} · {entry.badges} badges
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0 ml-2">
                  <p className="font-display font-extrabold">{entry.xp} XP</p>
                  <p
                    className={`text-[10px] ${
                      entry.isCurrentUser ? 'text-amber-200' : 'text-amber-600'
                    }`}
                  >
                    {entry.streak}d streak
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
