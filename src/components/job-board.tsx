"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, MapPin, Building, ExternalLink } from "lucide-react";

const PROFILES = [
  "Full-Stack Developer", "Back-End Developer", "Front-End Developer", 
  "Software Engineer", "AI Engineer", "Machine Learning Engineer", 
  "Data Engineer", "Data Scientist", "DevOps Engineer", "Cloud Engineer", 
  "Cybersecurity Engineer", "Software Architect", "Solution Architect", 
  "Web Developer", "Wordpress Developer", "Mobile Developer", 
  "QA Engineer / Software Tester", "Platform / Infrastructure Engineer", 
  "Big Data Engineer", "BI Developer"
];

const SENIORITIES = ["Junior", "Mid", "Senior"];

interface Job {
  employer_name: string;
  job_title: string;
  job_apply_link: string;
}

export default function JobBoard() {
  const [profile, setProfile] = useState<string>("Software Engineer");
  const [seniority, setSeniority] = useState<string>("Mid");

  const fetchJobs = async () => {
    const res = await fetch(`/api/jobs?profile=${encodeURIComponent(profile)}&seniority=${seniority}`);
    if (!res.ok) throw new Error("Failed to fetch");
    const json = await res.json();
    return json.data as Job[];
  };

  const { data: jobs, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ["jobs", profile, seniority],
    queryFn: fetchJobs,
    enabled: false, // Wait for manual search
  });

  return (
    <div className="w-full max-w-5xl mx-auto p-6 space-y-8">
      {/* Header section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Remote Job Board</h1>
        <p className="text-muted-foreground flex items-center gap-2">
          <MapPin size={16} /> All jobs are strictly remote or telework.
        </p>
      </div>

      {/* Input section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-muted/50 p-6 rounded-lg border">
        <div className="space-y-2">
          <label className="text-sm font-medium">Profile</label>
          <Select value={profile} onValueChange={setProfile}>
            <SelectTrigger>
              <SelectValue placeholder="Select Profile" />
            </SelectTrigger>
            <SelectContent>
              {PROFILES.map((p) => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Seniority</label>
          <Select value={seniority} onValueChange={setSeniority}>
            <SelectTrigger>
              <SelectValue placeholder="Select Seniority" />
            </SelectTrigger>
            <SelectContent>
              {SENIORITIES.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 flex flex-col justify-end">
          <Button 
            onClick={() => refetch()} 
            disabled={isFetching}
            className="w-full gap-2"
          >
            <Search size={16} />
            {isFetching ? "Searching..." : "Search Remote Jobs"}
          </Button>
        </div>
      </div>

      {/* Output Data Table */}
      <div className="border rounded-lg bg-card text-card-foreground shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[25%] font-bold">Company</TableHead>
              <TableHead className="w-[35%] font-bold">Job Title</TableHead>
              <TableHead className="font-bold text-left">Link to Offer</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isFetching ? (
              // Loading Skeleton
              Array.from({ length: 10 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-[80%]" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-[100%]" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-[100%]" /></TableCell>
                </TableRow>
              ))
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center text-destructive">
                  Error fetching jobs. Please try again later.
                </TableCell>
              </TableRow>
            ) : jobs && jobs.length > 0 ? (
              jobs.map((job, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-medium">
                    {job.employer_name || "Confidential"}
                  </TableCell>
                  <TableCell>{job.job_title}</TableCell>
                  <TableCell className="max-w-[400px] truncate text-xs text-blue-400">
                    <a 
                      href={job.job_apply_link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:underline break-all"
                    >
                      {job.job_apply_link}
                    </a>
                  </TableCell>
                </TableRow>
              ))
            ) : jobs && jobs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                  No remote jobs found for this profile.
                </TableCell>
              </TableRow>
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                  Select a profile and seniority to find remote jobs.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
