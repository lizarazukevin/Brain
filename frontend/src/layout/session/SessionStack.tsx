import { Children, Fragment, isValidElement, type ReactNode } from "react";

import { SessionDivider } from "./SessionDivider";

type SessionStackProps = { children: ReactNode; dividerPercent?: number };

/** Puts a divider between sessions, skipping any that are conditionally absent. */
export function SessionStack({ children, dividerPercent }: SessionStackProps) {
  const sessions = Children.toArray(children).filter(Boolean);

  return sessions.map((session, i) => (
    <Fragment key={isValidElement(session) ? session.key : i}>
      {i > 0 && <SessionDivider percent={dividerPercent} />}
      {session}
    </Fragment>
  ));
}
