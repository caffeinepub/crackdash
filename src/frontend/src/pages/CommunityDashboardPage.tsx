import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGetLeaderboard, useGetReports } from '../hooks/useQueries';
import LeaderboardCard from '../components/LeaderboardCard';
import ReportCard from '../components/ReportCard';
import { Loader2, Trophy, FileText } from 'lucide-react';

export default function CommunityDashboardPage() {
  const { data: leaderboard, isLoading: isLoadingLeaderboard } = useGetLeaderboard();
  const { data: reports, isLoading: isLoadingReports } = useGetReports();

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Community Dashboard
        </h1>
        <p className="text-lg text-muted-foreground">
          See top contributors and recent road issue reports from the CrackDash community.
        </p>
      </div>

      <Tabs defaultValue="leaderboard" className="space-y-8">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="leaderboard">
            <Trophy className="mr-2 h-4 w-4" />
            Leaderboard
          </TabsTrigger>
          <TabsTrigger value="reports">
            <FileText className="mr-2 h-4 w-4" />
            Recent Reports
          </TabsTrigger>
        </TabsList>

        <TabsContent value="leaderboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Social Credit Points Leaderboard</CardTitle>
              <CardDescription>
                Top contributors who are making our roads safer. Earn points by reporting issues!
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingLeaderboard ? (
                <div className="flex h-48 items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : leaderboard && leaderboard.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {leaderboard
                    .sort((a, b) => Number(b[1] - a[1]))
                    .map(([principal, points], index) => (
                      <LeaderboardCard
                        key={principal.toString()}
                        rank={index + 1}
                        principal={principal}
                        points={points}
                      />
                    ))}
                </div>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  No leaderboard data yet. Be the first to report an issue!
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>
                Latest road issues reported by the community, sorted by date.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingReports ? (
                <div className="flex h-48 items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : reports && reports.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {reports.map((report) => (
                    <ReportCard key={report.id.toString()} report={report} />
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  No reports yet. Be the first to report a road issue!
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
