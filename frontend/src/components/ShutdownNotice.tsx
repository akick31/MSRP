interface ShutdownNoticeProps {
  variant: 'popup' | 'permanent';
}

export default function ShutdownNotice({ variant }: ShutdownNoticeProps) {
  return (
    <div className="text-center space-y-3">
      <h2 className="text-lg font-bold text-msrp-text">
        {variant === 'popup' ? 'MSRP is winding down' : 'MSRP has ended'}
      </h2>
      <p className="text-sm text-msrp-muted">
        {variant === 'popup'
          ? 'Due to eBay API restrictions, today is the last day to play a new MSRP game. Starting tomorrow, this message will replace the game permanently. You can still play past games until the site goes dark sometime next March.'
          : 'Due to eBay API restrictions, MSRP is no longer able to generate new daily games. You can still play past games using the menu above. The site will remain available until it goes dark sometime next March.'}
      </p>
      <p className="text-sm text-msrp-muted">
        Check out{' '}
        <a
          href="https://savantle.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-msrp-accent underline hover:opacity-80 transition-opacity"
        >
          savantle.com
        </a>{' '}
        for a similar daily game based on Baseball Savant percentiles, or{' '}
        <a
          href="https://polyloon.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-msrp-accent underline hover:opacity-80 transition-opacity"
        >
          polyloon.com
        </a>{' '}
        for other projects.
      </p>
      <p className="text-sm text-msrp-muted">
        I'm also building a new game called Calibration. Each day you get five real facts, like a
        building's height or a country's population, and instead of guessing one number you guess a
        range. The tighter and more correct your range, the higher you score. Play it at{' '}
        <a
          href="https://calibrationgame.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-msrp-accent underline hover:opacity-80 transition-opacity"
        >
          calibrationgame.app
        </a>
        .
      </p>
    </div>
  );
}
