/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Generator from "./components/Generator";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-paper border-[12px] border-ink">
      <Header />
      <main className="flex-grow">
        <Generator />
      </main>
      <Footer />
    </div>
  );
}
