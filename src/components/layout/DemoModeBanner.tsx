import { USE_MOCK_DATA, DEMO_MODE_NOTICE } from "../../config/appConfig";

/**
 * Visible only when the app is running on development seed data.
 * It disappears entirely in any build where VITE_DATA_SOURCE is not "mock",
 * so a real deployment never shows it.
 */
export function DemoModeBanner() {
  if (!USE_MOCK_DATA) return null;
  return (
    <div className="border-b border-marigold-100 bg-marigold-50">
      <p className="container-page py-2 text-center text-xs font-medium text-marigold-600">
        {DEMO_MODE_NOTICE}
      </p>
    </div>
  );
}
