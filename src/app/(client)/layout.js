"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import ChatWithUs from "@/src/components/ChatWithUs";
import Footer from "@/src/components/Footer";
import Navbar from "@/src/components/header/Navbar";
import React from "react";
import { usePathname } from "next/navigation";

const ClientLayout = ({ children }) => {
  const pathname = usePathname();
  
  // Check if we're on pages that should hide the footer and Simplify360 bot
  const isSecuredBusinessLoanPage = pathname === "/apply/secured-business-loan";
  const isCibilScorePage = pathname === "/check-your-score" || pathname === "/cibil-score";
  const isEligibilityCalculatorPage = pathname === "/eligibility-calculator-form";
  const shouldHideFooter = isSecuredBusinessLoanPage || isCibilScorePage || isEligibilityCalculatorPage;
  const shouldHideSimplify360 = isSecuredBusinessLoanPage || isCibilScorePage || isEligibilityCalculatorPage;
  
  useEffect(() => {
    const handleWheel = (e) => {
      if (
        document.activeElement.type === "number" &&
        document.activeElement === e.target
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <>
      {/* Google Tag (gtag.js) - Conversion Tracking AW-17793926745 */}
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=AW-17793926745"
        strategy="afterInteractive"
      />
      <Script
        id="google-ads-conversion"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17793926745');
          `,
        }}
      />

      {/* Google Analytics (gtag.js) */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-Q4K8R8QL3W"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-Q4K8R8QL3W');
        `}
      </Script>

      {/* Meta Pixel Code */}
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '799887785949895');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=799887785949895&ev=PageView&noscript=1"
          alt=""
        />
      </noscript>

      <Navbar />
      {children}
      {!shouldHideFooter && <Footer />}
      
      {/* Simplify360 Widget Scripts - Only show when not on pages that should hide Simplify360 */}
      {!shouldHideSimplify360 && (
        <>
          <link rel="stylesheet" href="https://d2m39s2m8ekg0f.cloudfront.net/simplify360Style.css" />
          <Script
            src="https://d2m39s2m8ekg0f.cloudfront.net/Simplify360Chat.js"
            strategy="beforeInteractive"
          />
          <Script id="simplify360-config" strategy="beforeInteractive">
        {`
          window.getAppConfiguration = () => ({
            allowMicrophone: false,
            autoFullScreen: true,
            enableLoader: true,
            host: "cometd.simplify360.com",
            loghost: "data3.simplify360.com",
            token: "SkFDdlkxWkhNejM3QWdHc2d3TU9uQT09",
            configId: 3713,
            anonymous: true,
            timer: 4,
            timerPopUp: "We are here to help you",
            timerInterval: [1, 15, 30, 45, 120],
            timerMessages: ["", "", "", "How may I help you", "Do you need any help"],
            hideChatHis: true,
            notification: {
              isEnabled: false,
              audio: "notification.mp3",
            },
            configDetails: {
              welcomeMessage:
                "Hi there! Welcome to Chesterfield. <br> How can I help you today?",
              introductionMessage: "Ask Pragati?",
              brandIcon:
                "https://attachment-downloads-prod.s3.amazonaws.com/whatsapp/ask_pragati.png",
              brandName: "Ask Pragati",
              isHome: true,
              iconHeight: "100px",
              iconWidth: "100px",
              iconRadius: "21px",
              iconFontSize: 40,
              iconFontColor: "#fff",
              iconFont: "String",
              iconText: "String",
              defaultBotName: "Ask Pragati",
              header: "Hello!",
              headerMessage: " ",
              showPreviousSession: false,
              showAgents: true,
              showAgentInfo: true,
              startConversationMessage: "Start a Conversation",
              agentIndroductionMessage: "Our team typically replies in a few minutes",
              chatHistoryIntroductionMessage:
                "Want to take a peek at the chat history?",
              sessionCloseMessage:
                "Your conversation is closed. Thank you for contacting us!",
              sendChatTranscript: true,
              showForm: false,
              skipForm: true,
              startNewSession: true,
              A1iInColumn: true,
              allowManualSessionEnd: false,
              closeCoversationManually: false,
              inActiveDuration: 120,
              inActiveMessage:
                "You were inactive for more than 2 minutes now, so the session is closed. If there is still some problem existing please start a new conversation.",
              displayFooter: true,
              footerText: "Powered by",
              footerBrandText: "",
              footerLink: "https://www.simplify360.com/",
              footerIcon:
                "https://attachment-downloads-prod.s3.amazonaws.com/footer.png",
              brandMessage: "myDhan",
              brandWelcomeMessage: "",
              brandSubMessage:
                "Revolutionizing wealth management through unique assets like whiskey, rice, gold, and plane seats.",
              brandChannelSubMessage:
                "We help you get more Engagement on your YouTube video by promoting it to Relevant Audiences using Google Ads.",
              channelIntroText: "Talk to us on your favorite channel",
              contactFormIntroText: "This is contact form text",
              offline: false,
              offlineText: "We are currently offline!",
              offlineIntroText:
                "We are currently offline! Please contact us for more details",
              noconversation: "No Conversation Found",
              hideFAQ: true,
              isHome: true,
            },
            designDetails: {
              closeConversationButtonBackGround:
                "linear-gradient(124deg, rgb(0, 90, 255) 0%, rgb(18, 24, 164) 54%, rgb(14, 86, 197) 100%, rgb(0, 212, 255) 100%)",
              inputBorderColor: "rgb(201 208 251)",
              mainMenuButtonColor: "#FFF",
              mainMenuButtonBackground: "#3F51B7",
              mainMenubuttonBorderRadius: 20,
              loaderColor: "#3E50B5",
              dropDownFontColor: "#3F50B6",
              dropDownFontFamily: "Poppins",
              dropDownFontSize: "13px",
              dropDownFontWeight: 600,
              buttonHighlightTextColor: "#FFF",
              buttonBackgroundColor: "#FFF",
              buttonTextColor: "#3E59B5",
              buttonHighlightBackgroundColor: "#20295C",
              icon: "",
              iconHeight: 70,
              iconWidth: 75,
              iconRadius: 10,
              iconFont: "sans-serif;",
              iconFontSize: 40,
              iconFontColor: "#FFFFFF",
              messageFont: "sans-serif;",
              messageFontSize: 12,
              messageFontColor: "rgb(74, 111, 138)",
              senderMessageColor: "#FFF",
              recieverMessageColor: "#0066B3",
              ReceiverMessageFont: "poppins",
              ReceiverMessageFontSize: "13px",
              recieverMessageFontColor: "#fff",
              messageTimeFontSize: 10,
              messageTimeFontColor: "#3F51B7",
              senderMessageFontColor: "#20295C",
              senderFontWeight: 500,
              SenderMessageFont: "poppins",
              SenderMessageFontSize: "13px",
              headerColor:
                "linear-gradient(135deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)",
              headerTopColor:
                "linear-gradient(135deg, rgb(242, 245, 251) 0%, rgb(242, 245, 251) 100%)",
              headerBackgroundImage: "",
              headerHeight: 250,
              headerFont: "poppins",
              headerFontSize: 22,
              headerFontColor: "#1F175C",
              headerMessageFont: "poppins",
              headerMessageFontSize: 20,
              headerMessageFontColor: "#FFFFFF",
              selectionButtonColor:
                "linear-gradient(135deg, rgb(48, 71, 236) 0%, rgb(15, 34, 167) 100%)",
              selectionButtonTextColor: "rgb(74 111 138 / 75%)",
              selectionButtonFont: "poppins",
              selectionButtonFontSize: "13px",
              pageBackgroundColor: "#FFFFFF",
              selectionButtonsvgColor: "rgb(255, 255, 255)",
              selectionButtonsvgHeight: "50px",
              selectionButtonsvgWidth: "50px",
              selectionButtonBkgColor: "rgb(39 63 216)",
              selectionButtonTextBkgColor: "#FFFFFF",
              innerButtonSVGColor: "rgb(39 63 216)",
              convHeaderFontSize: 14,
              convHeaderFont: "poppins",
              footerFontColor: "#AAAAAA",
              footerFont: "sans-serif",
              footerFontSize: 12,
              brandHeight: 30,
              brandRadius: 10,
              brandWidth: 30,
              messageCloseTextFontColor: "#DC143C",
              formButtonText: "Submit",
              formButtonBackground: "rgb(31, 23, 92)",
              formButtonColor: "#fff",
              subHeaderFont: "poppins",
              subHeaderFontSize: 12,
              subHeaderFontColor: "rgba(74, 111, 138)",
              convHeaderMessageFontColor: "rgb(31, 23, 92)",
              listItemFontColor: "rgb(39 63 216)",
              paddingText: "7px 10px",
              launchIcon:
                "https://attachment-downloads-prod.s3.amazonaws.com/whatsapp/ask_pragati.png",
              launchIconHeight: "100px",
              launchIconWidth: "100px",
              contactFormButtonText: " ",
            },
            popupMessage: [
              {
                time: "00:00:05",
                text: "Hii All",
              },
              {
                time: "00:00:15",
                text: "Hello buddy",
              },
              {
                time: "00:01:00",
                text: "Welcom to chatbot",
              },
              {
                time: "00:01:05",
                text: "How may I help you",
              },
              {
                time: "00:01:15",
                text: "How may I help you",
              },
            ],
            form: [
              {
                "selposition": 1,
                "displayName": true,
                "selmultiple": false,
                "active": true,
                "primaryField": true,
                "updatedOn": "2025-07-14 07:05:17.0",
                "label": "Phone Number",
                "createdOn": "2025-07-14 07:05:17.0",
                "required": false,
                "webId": 501,
                "seltype": "txtBox",
                "id": 1388,
                "validate": "None"
              },
              {
                "selposition": 2,
                "displayName": false,
                "selmultiple": false,
                "active": true,
                "primaryField": true,
                "updatedOn": "2025-07-14 07:05:17.0",
                "label": "Name",
                "createdOn": "2025-07-14 07:05:17.0",
                "required": false,
                "webId": 501,
                "seltype": "txtBox",
                "id": 1389,
                "validate": "None"
              }
            ],
            showReset: false,
            newConversation: false,
            autoPopup: false,
            forceCloseButton: false,
            showGif: false,
            showLogo: true,
            hideAttachment: false,
            autoFullScreen: false,
            hideNewConversation: false,
            chatRetry: false,
            showFooter: true,
            showReset: true,
            isHome: true,
            chatWidth: 450,
            chatHeight: 550,
          });

          // Initialize when script is ready
          if (typeof Simplify360Chat !== 'undefined') {
            Simplify360Chat.init(getAppConfiguration());
          } else {
            window.addEventListener('load', function() {
              if (typeof Simplify360Chat !== 'undefined') {
                Simplify360Chat.init(getAppConfiguration());
              }
            });
          }
        `}
          </Script>
          <Script id="simplify360-device" strategy="afterInteractive">
            {`
              document.addEventListener("DOMContentLoaded", () => {
                const userAgent = navigator.userAgent.toLowerCase();
                let deviceType = "desktop";
                if (/mobi|android|iphone|ipad|tablet/.test(userAgent)) {
                  deviceType = "mobile";
                }
                if (typeof Simplify360Chat !== 'undefined') {
                  Simplify360Chat.setUser({ src: deviceType, isApp: true });
                }
              });
            `}
          </Script>
        </>
      )}
    </>
  );
};

export default ClientLayout;
