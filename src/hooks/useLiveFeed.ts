import { useState, useEffect, useRef } from 'react';

export interface FeedItem {
  id: number;
  specialist: string;
  emoji: string;
  color: string;
  action: string;
  timestamp: string;
}

const FEED_POOL: Omit<FeedItem, 'id' | 'timestamp'>[] = [
  { specialist: 'Emma', emoji: '🤖', color: '#6366f1', action: 'Resolved ticket #4821 — billing query closed in 38s' },
  { specialist: 'Lucas', emoji: '🎯', color: '#8b5cf6', action: 'Qualified lead from TechCorp — meeting booked for Thursday' },
  { specialist: 'Maya', emoji: '💬', color: '#38bdf8', action: 'Handled 12 simultaneous support chats with 100% CSAT' },
  { specialist: 'Daniel', emoji: '📊', color: '#10b981', action: 'Synced 340 CRM records — 3 revenue leaks detected & fixed' },
  { specialist: 'Sophia', emoji: '🌐', color: '#f59e0b', action: 'Engaged enterprise visitor — converted to demo booking' },
  { specialist: 'Emma', emoji: '🤖', color: '#6366f1', action: 'Escalated ticket #3201 to tier-2 with full context summary' },
  { specialist: 'Lucas', emoji: '🎯', color: '#8b5cf6', action: 'Sent 47 personalised outreach sequences — 8 replies' },
  { specialist: 'Maya', emoji: '💬', color: '#38bdf8', action: 'Resolved product return request — refund processed in 22s' },
  { specialist: 'Daniel', emoji: '📊', color: '#10b981', action: 'Triggered billing workflow for 18 renewal accounts' },
  { specialist: 'Sophia', emoji: '🌐', color: '#f59e0b', action: 'Detected high-intent visitor — served tailored pricing info' },
  { specialist: 'Emma', emoji: '🤖', color: '#6366f1', action: 'Processed 28 tickets in the last hour — 0 SLA breaches' },
  { specialist: 'Lucas', emoji: '🎯', color: '#8b5cf6', action: 'Prospected 112 ICP accounts from LinkedIn — 9 engaged' },
  { specialist: 'Maya', emoji: '💬', color: '#38bdf8', action: 'Multi-channel: handled email + chat + voice simultaneously' },
  { specialist: 'Daniel', emoji: '📊', color: '#10b981', action: 'Updated pipeline value — $247k ARR moved to Closed Won' },
  { specialist: 'Sophia', emoji: '🌐', color: '#f59e0b', action: 'A/B tested chat opener — conversion rate up 18% this week' },
  { specialist: 'Emma', emoji: '🤖', color: '#6366f1', action: 'Sent proactive check-in to 34 at-risk accounts' },
  { specialist: 'Lucas', emoji: '🎯', color: '#8b5cf6', action: 'Scheduled 3 enterprise demos for next week — all C-suite' },
  { specialist: 'Maya', emoji: '💬', color: '#38bdf8', action: 'Resolved payment dispute — customer retained, churn avoided' },
  { specialist: 'Daniel', emoji: '📊', color: '#10b981', action: 'Reconciled Stripe + HubSpot — found 7 mismatched contacts' },
  { specialist: 'Sophia', emoji: '🌐', color: '#f59e0b', action: 'Qualified 4 Fortune-500 visitors — routed to AE pipeline' },
  { specialist: 'Emma', emoji: '🤖', color: '#6366f1', action: 'Generated CSAT report — 96.4% satisfaction this week' },
  { specialist: 'Lucas', emoji: '🎯', color: '#8b5cf6', action: 'Re-engaged 12 dormant leads — 3 reopened opportunities' },
  { specialist: 'Maya', emoji: '💬', color: '#38bdf8', action: 'Drafted knowledge base article from recurring query pattern' },
  { specialist: 'Daniel', emoji: '📊', color: '#10b981', action: 'Automated renewal reminder — sent to 22 expiring contracts' },
  { specialist: 'Sophia', emoji: '🌐', color: '#f59e0b', action: 'Live session: walked visitor through product demo in real-time' },
  { specialist: 'Emma', emoji: '🤖', color: '#6366f1', action: 'Flagged 2 tickets requiring human review — context attached' },
  { specialist: 'Lucas', emoji: '🎯', color: '#8b5cf6', action: 'Researched 30 new accounts matching updated ICP criteria' },
  { specialist: 'Maya', emoji: '💬', color: '#38bdf8', action: 'Handled German-language support query — responded in German' },
  { specialist: 'Daniel', emoji: '📊', color: '#10b981', action: 'Detected duplicate contacts — cleaned 94 records in Salesforce' },
  { specialist: 'Sophia', emoji: '🌐', color: '#f59e0b', action: 'Served case study to visitor matching healthcare vertical' },
];

function getTimestamp(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function useLiveFeed(maxVisible = 6, interval = 2200) {
  const [items, setItems] = useState<FeedItem[]>([]);
  const poolRef = useRef<typeof FEED_POOL>([]);
  const poolIndexRef = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    poolRef.current = shuffle(FEED_POOL);
    poolIndexRef.current = 0;

    const addItem = () => {
      const pool = poolRef.current;
      const raw = pool[poolIndexRef.current % pool.length];
      poolIndexRef.current++;

      const item: FeedItem = {
        ...raw,
        id: idRef.current++,
        timestamp: getTimestamp(),
      };

      setItems((prev) => {
        const next = [...prev, item];
        return next.length > maxVisible ? next.slice(next.length - maxVisible) : next;
      });
    };

    // Seed initial items
    for (let i = 0; i < Math.min(4, maxVisible); i++) {
      const raw = poolRef.current[poolIndexRef.current % poolRef.current.length];
      poolIndexRef.current++;
      setItems((prev) => [
        ...prev,
        { ...raw, id: idRef.current++, timestamp: getTimestamp() },
      ]);
    }

    const timer = setInterval(addItem, interval);
    return () => clearInterval(timer);
  }, [maxVisible, interval]);

  return items;
}
