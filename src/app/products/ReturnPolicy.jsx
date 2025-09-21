import React from "react";

const ReturnPolicy = () => {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-4xl w-full bg-gray-900 rounded-2xl shadow-lg p-8 md:p-12">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Return <span className="text-indigo-500">Policy</span>
        </h1>
        <p className="text-center text-gray-400 mb-10">
          We want you to love your purchase. If you're not satisfied, check out
          our return & refund policy below.
        </p>

        {/* Policy Sections */}
        <div className="space-y-8 text-gray-300">
          <section>
            <h2 className="text-xl font-semibold text-indigo-400 mb-2">
              1. Eligibility for Returns
            </h2>
            <p>
              Items can be returned within <span className="font-medium">7 days</span> 
              of delivery in unused condition with all original packaging.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-indigo-400 mb-2">
              2. Non-Returnable Items
            </h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Customized or personalized products</li>
              <li>Items bought on clearance sale</li>
              <li>Products with obvious signs of use</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-indigo-400 mb-2">
              3. Refund Process
            </h2>
            <p>
              Once your return is received and inspected, we’ll notify you of
              the approval or rejection of your refund. Approved refunds will be
              credited to your original payment method within{" "}
              <span className="font-medium">5-7 business days</span>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-indigo-400 mb-2">
              4. Exchanges
            </h2>
            <p>
              We replace defective or damaged items at no cost. For size/color
              changes, standard return & reorder applies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-indigo-400 mb-2">
              5. Contact Support
            </h2>
            <p>
              For any return-related queries, reach us at{" "}
              <span className="text-white">support@example.com</span> or call{" "}
              <span className="text-white">+91 98765 43210</span>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default ReturnPolicy;
