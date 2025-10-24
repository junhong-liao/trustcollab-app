"use client"

import type React from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SettingsIcon, UsersIcon, ActivityIcon } from "lucide-react"

interface TrialTabsProps {
  trialId: string
  configurationContent: React.ReactNode
  candidatesContent: React.ReactNode
  activityContent: React.ReactNode
}

export function TrialTabs({ configurationContent, candidatesContent, activityContent }: TrialTabsProps) {
  return (
    <Tabs defaultValue="configuration" className="space-y-6">
      <TabsList className="grid w-full grid-cols-3 lg:w-auto">
        <TabsTrigger value="configuration" className="gap-2">
          <SettingsIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Configuration</span>
        </TabsTrigger>
        <TabsTrigger value="candidates" className="gap-2">
          <UsersIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Candidates</span>
        </TabsTrigger>
        <TabsTrigger value="activity" className="gap-2">
          <ActivityIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Activity</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="configuration" className="space-y-6">
        {configurationContent}
      </TabsContent>

      <TabsContent value="candidates" className="space-y-6">
        {candidatesContent}
      </TabsContent>

      <TabsContent value="activity" className="space-y-6">
        {activityContent}
      </TabsContent>
    </Tabs>
  )
}
