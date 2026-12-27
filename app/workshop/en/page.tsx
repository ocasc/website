import type { Metadata } from "next";
import { IcpNotice } from "@/components/icp-notice";

export const metadata: Metadata = {
  title: "Verifying AI Safety Commitments · 3 December 2026, Shenzhen",
  description:
    "A small technical workshop in Shenzhen on 3 December 2026: once a datacenter has been accepted and paid for, can anyone still check what is running in it?",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Verifying AI Safety Commitments · 3 December 2026, Shenzhen",
    description:
      "A small technical workshop: after acceptance, how do you check the machines are still the ones you paid for?",
    images: [{ url: "/workshop/og-en.png", width: 1200, height: 630 }],
  },
};

export default function WorkshopPageEn() {
  return (
    <main className="ws">
      <header className="ws-hero">
        <div className="ws-eyebrow-row">
          <p className="ws-eyebrow">Past event · OCASC workshop archive</p>
          <a className="ws-lang" href="/workshop" hrefLang="zh-CN">
            中文
          </a>
        </div>
        <h1>Verifying AI Safety Commitments</h1>
        <p className="ws-en">AI 安全承诺核验</p>
        <p className="ws-lead">The original programme for a three-hour discussion in Shenzhen: what would a workable verification process look like?</p>
        <div className="ws-meta">
          <span>18:00–21:00, 3 December 2026 · Shenzhen</span>
          <span>OCASC × AI Safety Node × muShenzhen</span>
        </div>
      </header>

      <div className="ws-grid">
        <div className="ws-main">
          <section className="ws-section">
            <h2>Discussion goals</h2>
            <p>Through the guest talks and roundtable, you can:</p>
            <ul>
              <li>Explore verification methods in China and internationally, including what evidence they can provide and their limits</li>
              <li>Connect with speakers in China and abroad and with peers in related fields; bring a concrete problem from your work</li>
              <li>Discuss which verification challenges might become products or startup ideas, and who might need them</li>
              <li>Consider how compute records, remote attestation or reproducible evaluations could be used in your work</li>
            </ul>
          </section>

          <section className="ws-section">
            <p className="ws-num">01</p>
            <h2>Why AI safety needs verification</h2>
            <p>
              Most judgements about AI safety rest on conclusions someone else supplies: how capable a
              model is, what safeguards were added, where training and inference actually run. The systems
              are closed, the machines sit in someone else&apos;s datacenter, evaluations usually come back
              as summary numbers, and nobody outside can measure any of it. Verification is what lets an
              outsider check for themselves.
            </p>
            <p>
              The most public of these conclusions are the safety documents labs publish themselves. Over
              the past three years Anthropic, OpenAI and Google DeepMind each released one, stating what a
              capability level means and which safeguards have to be in place.
            </p>
            <ul>
              <li>
                Anthropic&apos;s{" "}
                <a href="https://www.secrss.com/articles/87619" target="_blank" rel="noopener noreferrer">
                  Responsible Scaling Policy (RSP)
                </a>{" "}
                sorts capabilities into tiers and writes down the safeguards required at each tier
              </li>
              <li>
                OpenAI&apos;s{" "}
                <a href="https://www.ithome.com/0/845/524.htm" target="_blank" rel="noopener noreferrer">
                  Preparedness Framework
                </a>{" "}
                fixes the evaluation method and the launch threshold first, then reports by capability tier
              </li>
              <li>
                Google DeepMind&apos;s{" "}
                <a href="https://www.thepaper.cn/newsDetail_forward_31665820" target="_blank" rel="noopener noreferrer">
                  Frontier Safety Framework
                </a>{" "}
                maps capability thresholds to specific security measures
              </li>
            </ul>
            <p>
              The company makes the judgement and supervises its own execution; what outsiders see is the
              published document. Whether a commitment was kept cannot be answered by reading it. That takes
              material someone else can check: evaluation records, the environment training and inference
              ran in, when a configuration changed.
            </p>
            <p>
              In May 2024, 16 companies signed the{" "}
              <a href="https://www.chinanews.com.cn/cj/2024/05-23/10222198.shtml" target="_blank" rel="noopener noreferrer">
                Frontier AI Safety Commitments
              </a>{" "}
              at the Seoul summit, Zhipu AI among them. Each agreed to describe, under its own safety
              framework, how it assesses model risk. What they hand in is still their own account.
            </p>
            <p>
              Commitments also change. In February 2026 Anthropic published the third version of its RSP and{" "}
              <a href="https://www.ithome.com/0/923/451.htm" target="_blank" rel="noopener noreferrer">
                dropped the core commitment not to train or release a model whose safeguards were insufficient
              </a>
              ; in an interview with Time, its chief science officer cited rivals moving faster and
              unilateral restraint being unreasonable. Changing the policy is the company&apos;s call, but
              whether the earlier version was honoured gets harder to check with time. Verification has to
              happen then, and the material has to be kept.
            </p>
            <p>
              China takes a different route: algorithm filing, security assessment, content labelling. The
              National Technical Committee 260 (TC260) published{" "}
              <a href="https://www.cac.gov.cn/2026-09/14/c_1791137092283345.htm" target="_blank" rel="noopener noreferrer">
                version 3.0 of its AI Safety Governance Framework
              </a>{" "}
              on 14 September 2026, with more detail than the previous edition on risk classification and
              the technical measures attached to each level. Both routes end at the same question: can what
              was written down be checked afterwards?
            </p>
            <p>
              Over the past two years OCASC has been doing field building in the Chinese-language AI safety
              community: running events and connecting the people who work on it. This time we want the
              discussion to land on something concrete. One datacenter, checked item by item.
            </p>
            <ul>
              <li>
                Whether the machines are the batch that was accepted: model, serial numbers, accelerator
                count, interconnect topology, checked line by line against the acceptance record
              </li>
              <li>
                Whether the environment was touched: firmware, driver and boot configuration versions, plus
                the remote attestation report issued by the TEE
              </li>
              <li>
                Whether what runs has changed: hashes of images and weights, cluster scheduling
                configuration, whether the logs are continuous and complete
              </li>
              <li>
                Whether performance still matches: rerun the same benchmark and see how far the numbers drift
              </li>
            </ul>
          </section>

          <section className="ws-section">
            <p className="ws-num">02</p>
            <h2>What verification has to satisfy</h2>
            <p>
              Verification involves two parties: the prover and the outside verifier. The prover has trade
              secrets, so the verification runs inside its own environment; the outside party never reads
              the raw data, only the conclusion. That conclusion still has to be independently checkable,
              and what makes it checkable is hardware backing, a remote attestation report from a TEE, not
              the prover&apos;s own statement.
            </p>
            <ul>
              <li>
                The prover only produces evidence; the judgement happens outside. What the outside party
                trusts has to rest on the trusted execution environment and the vendor certificate chain
              </li>
              <li>
                Collecting evidence has to be light enough not to disturb daily operation. Which checks cost
                a fixed amount and which consume machine time has to be counted separately
              </li>
              <li>
                Checking a small part of a datacenter should say something about all of it. That holds only
                when configurations and images are consistent and a checkable inventory is kept; in a
                heterogeneous cluster under dynamic scheduling, how far a sample reaches has to be stated
              </li>
              <li>
                Someone else following the same steps has to reach the same conclusion, and a year later the
                material has to still exist and still be retrievable
              </li>
            </ul>
            <p>
              The software route is moving too. In November Anthropic open-sourced{" "}
              <a href="https://www.anthropic.com/research/provable-inference" target="_blank" rel="noopener noreferrer">
                FlashProve
              </a>
              , a prototype for provable inference: the provider attaches a zero-knowledge proof, and an
              outsider can confirm a response came from the claimed model without learning the weights.
              Producing the proof costs 70–95× the inference compute; checking it is cheap.
            </p>
          </section>

          <section className="ws-section">
            <p className="ws-num">03</p>
            <h2>Original programme</h2>
            <p>
              The evening will include guest talks followed by a roundtable. Speakers will draw on public
              materials, research and technical practice to discuss verification methods and their limits.
              The discussion will return to the four points above.
            </p>
            <p>Confirmed speakers:</p>
            <ul>
              <li>Sarah Sun | Research Affiliate, Oxford Martin AI Governance Initiative, technical governance team; Co-chair, Affiliate Programming Working Group, IASEAI</li>
              <li>Pascal Berrang | Tech Lead for AI Verification, Singapore AI Safety Hub (SASH); Associate Professor, University of Birmingham. Joining remotely.</li>
              <li>Wen Feng Wang | Phala, trusted execution environments (TEEs)</li>
            </ul>
            <p>The planned output was two lists: evidence for later checks and gaps that remained.</p>
          </section>

          <section className="ws-section">
            <p className="ws-num">04</p>
            <h2>Who it is for</h2>
            <p>
              Engineers who have worked on acceptance testing, cluster scheduling, remote attestation or log
              integrity, and colleagues on the buyer side who audit compute projects. This material ends up
              in your hands to check. People working on zero-knowledge proofs or verifiable computation are
              welcome too: letting an outsider confirm a conclusion without raw data is the step this room
              has the least practice with.
            </p>
          </section>

          <section className="ws-section">
            <p className="ws-num">05</p>
            <h2>Who runs it</h2>
            <p>
              Initiated by OCASC, the Chinese-language AI safety community, as one of the muShenzhen
              co-creation events that day; muShenzhen provides the venue. AI Safety Node (Ecomonitor), the
              group behind AI Security Day at muShanghai AI Week in May, co-organises. Convened by Sarah,
              who researches technical AI safety governance at the Oxford Martin School.
            </p>
          </section>
        </div>

        <aside className="ws-rail">
          <div className="ws-card">
            <strong>Past event · 3 December 2026</strong>
            <p className="ws-note">Shenzhen · 18:00–21:00</p>
            <a className="ws-btn" href="/en#events">All events</a>
          </div>
        </aside>
      </div>

      <footer className="ws-foot">
        <span>OCASC · AI Safety Node · muShenzhen</span>
        <IcpNotice />
      </footer>
    </main>
  );
}