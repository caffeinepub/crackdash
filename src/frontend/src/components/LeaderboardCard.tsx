import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award } from 'lucide-react';
import type { Principal } from '@icp-sdk/core/principal';

interface LeaderboardCardProps {
  rank: number;
  principal: Principal;
  points: bigint;
}

export default function LeaderboardCard({ rank, principal, points }: LeaderboardCardProps) {
  const getRankIcon = () => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />;
    return null;
  };

  const getRankBadgeVariant = () => {
    if (rank <= 3) return 'default';
    return 'secondary';
  };

  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getRankIcon()}
            <Badge variant={getRankBadgeVariant()}>#{rank}</Badge>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-crackdash-green">{points.toString()}</div>
            <div className="text-xs text-muted-foreground">points</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-xs text-muted-foreground">
          <span className="font-mono">{principal.toString().slice(0, 20)}...</span>
        </div>
      </CardContent>
    </Card>
  );
}
