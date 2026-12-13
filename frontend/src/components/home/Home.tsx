import { Fragment } from "react";

import { useProfile } from "#/hooks";
import { Session, SessionStack } from "#/layout";

import { TypewriterTitles } from "./animation/TypewriterTitles";
import { FeaturedProjects, ProfileBio, VisualFeed, ConnectLinks } from "./content";

export function Home() {
  const { data: profile } = useProfile();

  return (
    <Fragment>
      <div className="flex flex-col h-full font-mono">
        <div className="mb-6 border-b border-space-border/60 pb-4 short:mb-2 short:pb-2">
          <Session title="SYSTEM.BOOT" flush>
            <p className="text-llama text-sm mb-2">
              &gt; whoami<span className="animate-pulse">_</span>
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold text-offwhite tracking-tight mb-2">
              {profile.name}
            </h1>
            <TypewriterTitles />
          </Session>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 flex-1">
          <div className="md:col-span-2 flex flex-col md:pr-6 md:border-r border-space-border/60 pb-6 md:pb-6">
            <SessionStack>
              <ProfileBio content={profile.bio} />
              <FeaturedProjects />
            </SessionStack>
          </div>

          <div className="md:pl-6 flex flex-col pt-6 md:pt-0 pb-6 md:pb-0">
            <SessionStack>
              <div className="w-full">
                <VisualFeed avatar={profile.avatar} name={profile.name} resume={profile.resume} />
              </div>
              <ConnectLinks
                githubUrl={profile.github_url}
                linkedinUrl={profile.linkedin_url}
                mediumUrl={profile.medium_url}
                email={profile.email}
              />
            </SessionStack>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
