// Generated from tokens/pgts.tokens.json and tokens/apple-dynamic-type.json. Do not edit manually.
window.PGTSAppleDynamicTypeData = {
  "generatedFrom": [
    "tokens/pgts.tokens.json",
    "tokens/apple-dynamic-type.json"
  ],
  "name": "Pretty Good Type Scale",
  "shortName": "PGTS",
  "version": "0.1.0-alpha.1",
  "baseDynamicTypeSize": "large",
  "leanRoles": [
    "display",
    "headline-large",
    "title-large",
    "title",
    "body",
    "footnote"
  ],
  "dynamicTypeSizes": [
    {
      "id": "xSmall",
      "label": "xSmall",
      "appleLabel": "xSmall",
      "swiftUICase": "xSmall",
      "uiContentSizeCategory": "extraSmall",
      "isAccessibilitySize": false
    },
    {
      "id": "small",
      "label": "Small",
      "appleLabel": "Small",
      "swiftUICase": "small",
      "uiContentSizeCategory": "small",
      "isAccessibilitySize": false
    },
    {
      "id": "medium",
      "label": "Medium",
      "appleLabel": "Medium",
      "swiftUICase": "medium",
      "uiContentSizeCategory": "medium",
      "isAccessibilitySize": false
    },
    {
      "id": "large",
      "label": "Large",
      "appleLabel": "Large (default)",
      "swiftUICase": "large",
      "uiContentSizeCategory": "large",
      "isAccessibilitySize": false
    },
    {
      "id": "xLarge",
      "label": "xLarge",
      "appleLabel": "xLarge",
      "swiftUICase": "xLarge",
      "uiContentSizeCategory": "extraLarge",
      "isAccessibilitySize": false
    },
    {
      "id": "xxLarge",
      "label": "xxLarge",
      "appleLabel": "xxLarge",
      "swiftUICase": "xxLarge",
      "uiContentSizeCategory": "extraExtraLarge",
      "isAccessibilitySize": false
    },
    {
      "id": "xxxLarge",
      "label": "xxxLarge",
      "appleLabel": "xxxLarge",
      "swiftUICase": "xxxLarge",
      "uiContentSizeCategory": "extraExtraExtraLarge",
      "isAccessibilitySize": false
    },
    {
      "id": "accessibility1",
      "label": "Accessibility 1",
      "appleLabel": "AX1",
      "swiftUICase": "accessibility1",
      "uiContentSizeCategory": "accessibilityMedium",
      "isAccessibilitySize": true
    },
    {
      "id": "accessibility2",
      "label": "Accessibility 2",
      "appleLabel": "AX2",
      "swiftUICase": "accessibility2",
      "uiContentSizeCategory": "accessibilityLarge",
      "isAccessibilitySize": true
    },
    {
      "id": "accessibility3",
      "label": "Accessibility 3",
      "appleLabel": "AX3",
      "swiftUICase": "accessibility3",
      "uiContentSizeCategory": "accessibilityExtraLarge",
      "isAccessibilitySize": true
    },
    {
      "id": "accessibility4",
      "label": "Accessibility 4",
      "appleLabel": "AX4",
      "swiftUICase": "accessibility4",
      "uiContentSizeCategory": "accessibilityExtraExtraLarge",
      "isAccessibilitySize": true
    },
    {
      "id": "accessibility5",
      "label": "Accessibility 5",
      "appleLabel": "AX5",
      "swiftUICase": "accessibility5",
      "uiContentSizeCategory": "accessibilityExtraExtraExtraLarge",
      "isAccessibilitySize": true
    }
  ],
  "textStyles": [
    {
      "id": "largeTitle",
      "appleLabel": "Large Title",
      "swiftUITextStyle": "largeTitle",
      "uiKitTextStyle": "largeTitle"
    },
    {
      "id": "title",
      "appleLabel": "Title 1",
      "swiftUITextStyle": "title",
      "uiKitTextStyle": "title1"
    },
    {
      "id": "title2",
      "appleLabel": "Title 2",
      "swiftUITextStyle": "title2",
      "uiKitTextStyle": "title2"
    },
    {
      "id": "title3",
      "appleLabel": "Title 3",
      "swiftUITextStyle": "title3",
      "uiKitTextStyle": "title3"
    },
    {
      "id": "headline",
      "appleLabel": "Headline",
      "swiftUITextStyle": "headline",
      "uiKitTextStyle": "headline"
    },
    {
      "id": "body",
      "appleLabel": "Body",
      "swiftUITextStyle": "body",
      "uiKitTextStyle": "body"
    },
    {
      "id": "footnote",
      "appleLabel": "Footnote",
      "swiftUITextStyle": "footnote",
      "uiKitTextStyle": "footnote"
    },
    {
      "id": "caption1",
      "appleLabel": "Caption 1",
      "swiftUITextStyle": "caption",
      "uiKitTextStyle": "caption1"
    },
    {
      "id": "caption2",
      "appleLabel": "Caption 2",
      "swiftUITextStyle": "caption2",
      "uiKitTextStyle": "caption2"
    }
  ],
  "platforms": {
    "iOS": {
      "label": "iOS",
      "sourceStatus": "exact",
      "sourceNote": "Uses Apple HIG iOS/iPadOS Dynamic Type size tables.",
      "baseMode": "mobile",
      "supportsUserDynamicType": true,
      "scaleSourcePlatform": "iOS"
    },
    "iPadOS": {
      "label": "iPadOS",
      "sourceStatus": "exact",
      "sourceNote": "Uses the same Apple HIG Dynamic Type size tables as iOS.",
      "baseMode": "desktop",
      "supportsUserDynamicType": true,
      "scaleSourcePlatform": "iOS"
    },
    "macOS": {
      "label": "macOS",
      "sourceStatus": "static",
      "sourceNote": "SwiftUI dynamicTypeSize cannot be changed by users on macOS and does not affect text size.",
      "baseMode": "desktop",
      "supportsUserDynamicType": false,
      "scaleSourcePlatform": "macOS"
    },
    "tvOS": {
      "label": "tvOS",
      "sourceStatus": "projected",
      "sourceNote": "tvOS 27 Large Text follows Dynamic Type, but this table is projected from iOS ratios until exact tvOS 27 SDK probe data is added.",
      "baseMode": "tvOS",
      "supportsUserDynamicType": true,
      "scaleSourcePlatform": "iOS"
    }
  },
  "sources": [
    {
      "label": "UIKit scaling fonts automatically",
      "url": "https://developer.apple.com/documentation/UIKit/scaling-fonts-automatically"
    },
    {
      "label": "SwiftUI applying custom fonts to text",
      "url": "https://developer.apple.com/documentation/SwiftUI/Applying-Custom-Fonts-to-Text"
    },
    {
      "label": "SwiftUI DynamicTypeSize",
      "url": "https://developer.apple.com/documentation/swiftui/dynamictypesize"
    },
    {
      "label": "Apple HIG Typography",
      "url": "https://developer.apple.com/design/human-interface-guidelines/typography"
    },
    {
      "label": "WWDC 2026 session 221",
      "url": "https://developer.apple.com/videos/play/wwdc2026/221/"
    }
  ],
  "roleMappings": {
    "editorial-mega-display": {
      "dynamicTextStyle": "largeTitle",
      "tvOSStyle": "title1"
    },
    "display-large": {
      "dynamicTextStyle": "largeTitle",
      "tvOSStyle": "title1"
    },
    "display": {
      "dynamicTextStyle": "largeTitle",
      "tvOSStyle": "title1"
    },
    "headline-large": {
      "dynamicTextStyle": "title",
      "tvOSStyle": "title2"
    },
    "headline": {
      "dynamicTextStyle": "title2",
      "tvOSStyle": "title3"
    },
    "title-large": {
      "dynamicTextStyle": "title3",
      "tvOSStyle": "headline"
    },
    "title": {
      "dynamicTextStyle": "headline",
      "tvOSStyle": "subtitle1"
    },
    "body": {
      "dynamicTextStyle": "body",
      "tvOSStyle": "body"
    },
    "footnote": {
      "dynamicTextStyle": "footnote",
      "tvOSStyle": "callout"
    },
    "caption": {
      "dynamicTextStyle": "caption1",
      "tvOSStyle": "caption1"
    },
    "legal": {
      "dynamicTextStyle": "caption2",
      "tvOSStyle": "caption2"
    }
  },
  "referenceMetrics": {
    "iOS": {
      "largeTitle": {
        "xSmall": {
          "pointSize": 31,
          "lineHeight": 38
        },
        "small": {
          "pointSize": 32,
          "lineHeight": 39
        },
        "medium": {
          "pointSize": 33,
          "lineHeight": 40
        },
        "large": {
          "pointSize": 34,
          "lineHeight": 41
        },
        "xLarge": {
          "pointSize": 36,
          "lineHeight": 43
        },
        "xxLarge": {
          "pointSize": 38,
          "lineHeight": 46
        },
        "xxxLarge": {
          "pointSize": 40,
          "lineHeight": 48
        },
        "accessibility1": {
          "pointSize": 44,
          "lineHeight": 52
        },
        "accessibility2": {
          "pointSize": 48,
          "lineHeight": 57
        },
        "accessibility3": {
          "pointSize": 52,
          "lineHeight": 61
        },
        "accessibility4": {
          "pointSize": 56,
          "lineHeight": 66
        },
        "accessibility5": {
          "pointSize": 60,
          "lineHeight": 70
        }
      },
      "title": {
        "xSmall": {
          "pointSize": 25,
          "lineHeight": 31
        },
        "small": {
          "pointSize": 26,
          "lineHeight": 32
        },
        "medium": {
          "pointSize": 27,
          "lineHeight": 33
        },
        "large": {
          "pointSize": 28,
          "lineHeight": 34
        },
        "xLarge": {
          "pointSize": 30,
          "lineHeight": 37
        },
        "xxLarge": {
          "pointSize": 32,
          "lineHeight": 39
        },
        "xxxLarge": {
          "pointSize": 34,
          "lineHeight": 41
        },
        "accessibility1": {
          "pointSize": 38,
          "lineHeight": 46
        },
        "accessibility2": {
          "pointSize": 43,
          "lineHeight": 51
        },
        "accessibility3": {
          "pointSize": 48,
          "lineHeight": 57
        },
        "accessibility4": {
          "pointSize": 53,
          "lineHeight": 62
        },
        "accessibility5": {
          "pointSize": 58,
          "lineHeight": 68
        }
      },
      "title2": {
        "xSmall": {
          "pointSize": 19,
          "lineHeight": 24
        },
        "small": {
          "pointSize": 20,
          "lineHeight": 25
        },
        "medium": {
          "pointSize": 21,
          "lineHeight": 26
        },
        "large": {
          "pointSize": 22,
          "lineHeight": 28
        },
        "xLarge": {
          "pointSize": 24,
          "lineHeight": 30
        },
        "xxLarge": {
          "pointSize": 26,
          "lineHeight": 32
        },
        "xxxLarge": {
          "pointSize": 28,
          "lineHeight": 34
        },
        "accessibility1": {
          "pointSize": 34,
          "lineHeight": 41
        },
        "accessibility2": {
          "pointSize": 39,
          "lineHeight": 47
        },
        "accessibility3": {
          "pointSize": 44,
          "lineHeight": 52
        },
        "accessibility4": {
          "pointSize": 50,
          "lineHeight": 59
        },
        "accessibility5": {
          "pointSize": 56,
          "lineHeight": 66
        }
      },
      "title3": {
        "xSmall": {
          "pointSize": 17,
          "lineHeight": 22
        },
        "small": {
          "pointSize": 18,
          "lineHeight": 23
        },
        "medium": {
          "pointSize": 19,
          "lineHeight": 24
        },
        "large": {
          "pointSize": 20,
          "lineHeight": 25
        },
        "xLarge": {
          "pointSize": 22,
          "lineHeight": 28
        },
        "xxLarge": {
          "pointSize": 24,
          "lineHeight": 30
        },
        "xxxLarge": {
          "pointSize": 26,
          "lineHeight": 32
        },
        "accessibility1": {
          "pointSize": 31,
          "lineHeight": 38
        },
        "accessibility2": {
          "pointSize": 37,
          "lineHeight": 44
        },
        "accessibility3": {
          "pointSize": 43,
          "lineHeight": 51
        },
        "accessibility4": {
          "pointSize": 49,
          "lineHeight": 58
        },
        "accessibility5": {
          "pointSize": 55,
          "lineHeight": 65
        }
      },
      "headline": {
        "xSmall": {
          "pointSize": 14,
          "lineHeight": 19
        },
        "small": {
          "pointSize": 15,
          "lineHeight": 20
        },
        "medium": {
          "pointSize": 16,
          "lineHeight": 21
        },
        "large": {
          "pointSize": 17,
          "lineHeight": 22
        },
        "xLarge": {
          "pointSize": 19,
          "lineHeight": 24
        },
        "xxLarge": {
          "pointSize": 21,
          "lineHeight": 26
        },
        "xxxLarge": {
          "pointSize": 23,
          "lineHeight": 29
        },
        "accessibility1": {
          "pointSize": 28,
          "lineHeight": 34
        },
        "accessibility2": {
          "pointSize": 33,
          "lineHeight": 40
        },
        "accessibility3": {
          "pointSize": 40,
          "lineHeight": 48
        },
        "accessibility4": {
          "pointSize": 47,
          "lineHeight": 56
        },
        "accessibility5": {
          "pointSize": 53,
          "lineHeight": 62
        }
      },
      "body": {
        "xSmall": {
          "pointSize": 14,
          "lineHeight": 19
        },
        "small": {
          "pointSize": 15,
          "lineHeight": 20
        },
        "medium": {
          "pointSize": 16,
          "lineHeight": 21
        },
        "large": {
          "pointSize": 17,
          "lineHeight": 22
        },
        "xLarge": {
          "pointSize": 19,
          "lineHeight": 24
        },
        "xxLarge": {
          "pointSize": 21,
          "lineHeight": 26
        },
        "xxxLarge": {
          "pointSize": 23,
          "lineHeight": 29
        },
        "accessibility1": {
          "pointSize": 28,
          "lineHeight": 34
        },
        "accessibility2": {
          "pointSize": 33,
          "lineHeight": 40
        },
        "accessibility3": {
          "pointSize": 40,
          "lineHeight": 48
        },
        "accessibility4": {
          "pointSize": 47,
          "lineHeight": 56
        },
        "accessibility5": {
          "pointSize": 53,
          "lineHeight": 62
        }
      },
      "footnote": {
        "xSmall": {
          "pointSize": 12,
          "lineHeight": 16
        },
        "small": {
          "pointSize": 12,
          "lineHeight": 16
        },
        "medium": {
          "pointSize": 12,
          "lineHeight": 16
        },
        "large": {
          "pointSize": 13,
          "lineHeight": 18
        },
        "xLarge": {
          "pointSize": 15,
          "lineHeight": 20
        },
        "xxLarge": {
          "pointSize": 17,
          "lineHeight": 22
        },
        "xxxLarge": {
          "pointSize": 19,
          "lineHeight": 24
        },
        "accessibility1": {
          "pointSize": 23,
          "lineHeight": 29
        },
        "accessibility2": {
          "pointSize": 27,
          "lineHeight": 33
        },
        "accessibility3": {
          "pointSize": 33,
          "lineHeight": 40
        },
        "accessibility4": {
          "pointSize": 38,
          "lineHeight": 46
        },
        "accessibility5": {
          "pointSize": 44,
          "lineHeight": 52
        }
      },
      "caption1": {
        "xSmall": {
          "pointSize": 11,
          "lineHeight": 13
        },
        "small": {
          "pointSize": 11,
          "lineHeight": 13
        },
        "medium": {
          "pointSize": 11,
          "lineHeight": 13
        },
        "large": {
          "pointSize": 12,
          "lineHeight": 16
        },
        "xLarge": {
          "pointSize": 14,
          "lineHeight": 19
        },
        "xxLarge": {
          "pointSize": 16,
          "lineHeight": 21
        },
        "xxxLarge": {
          "pointSize": 18,
          "lineHeight": 23
        },
        "accessibility1": {
          "pointSize": 22,
          "lineHeight": 28
        },
        "accessibility2": {
          "pointSize": 26,
          "lineHeight": 32
        },
        "accessibility3": {
          "pointSize": 32,
          "lineHeight": 39
        },
        "accessibility4": {
          "pointSize": 37,
          "lineHeight": 44
        },
        "accessibility5": {
          "pointSize": 43,
          "lineHeight": 51
        }
      },
      "caption2": {
        "xSmall": {
          "pointSize": 11,
          "lineHeight": 13
        },
        "small": {
          "pointSize": 11,
          "lineHeight": 13
        },
        "medium": {
          "pointSize": 11,
          "lineHeight": 13
        },
        "large": {
          "pointSize": 11,
          "lineHeight": 13
        },
        "xLarge": {
          "pointSize": 13,
          "lineHeight": 18
        },
        "xxLarge": {
          "pointSize": 15,
          "lineHeight": 20
        },
        "xxxLarge": {
          "pointSize": 17,
          "lineHeight": 22
        },
        "accessibility1": {
          "pointSize": 20,
          "lineHeight": 25
        },
        "accessibility2": {
          "pointSize": 24,
          "lineHeight": 30
        },
        "accessibility3": {
          "pointSize": 29,
          "lineHeight": 35
        },
        "accessibility4": {
          "pointSize": 34,
          "lineHeight": 41
        },
        "accessibility5": {
          "pointSize": 40,
          "lineHeight": 48
        }
      }
    },
    "macOS": {
      "largeTitle": {
        "pointSize": 26,
        "lineHeight": 32
      },
      "title": {
        "pointSize": 22,
        "lineHeight": 26
      },
      "title2": {
        "pointSize": 17,
        "lineHeight": 22
      },
      "title3": {
        "pointSize": 15,
        "lineHeight": 20
      },
      "headline": {
        "pointSize": 13,
        "lineHeight": 16
      },
      "body": {
        "pointSize": 13,
        "lineHeight": 16
      },
      "footnote": {
        "pointSize": 10,
        "lineHeight": 13
      },
      "caption1": {
        "pointSize": 10,
        "lineHeight": 13
      },
      "caption2": {
        "pointSize": 10,
        "lineHeight": 13
      }
    },
    "tvOSLarge": {
      "title1": {
        "pointSize": 76,
        "lineHeight": 96
      },
      "title2": {
        "pointSize": 57,
        "lineHeight": 66
      },
      "title3": {
        "pointSize": 48,
        "lineHeight": 56
      },
      "headline": {
        "pointSize": 38,
        "lineHeight": 46
      },
      "subtitle1": {
        "pointSize": 38,
        "lineHeight": 46
      },
      "callout": {
        "pointSize": 31,
        "lineHeight": 38
      },
      "body": {
        "pointSize": 29,
        "lineHeight": 36
      },
      "caption1": {
        "pointSize": 25,
        "lineHeight": 32
      },
      "caption2": {
        "pointSize": 23,
        "lineHeight": 30
      }
    }
  },
  "roles": [
    {
      "id": "editorial-mega-display",
      "name": "Editorial Mega Display",
      "family": "heading",
      "className": ".editorial-mega-display",
      "traditionalName": "Seven line pica",
      "description": "Large editorial display anchor for exceptional page-level emphasis.",
      "appleTextStyle": "largeTitle",
      "appleTextStyleLabel": "Large Title",
      "swiftUITextStyle": "largeTitle",
      "uiKitTextStyle": "largeTitle",
      "tvOSStyle": "title1",
      "tvOSStyleLabel": "Title 1",
      "base": {
        "mobilePointSize": 80,
        "desktopPointSize": 112,
        "printPointSize": 57,
        "mobileLineHeight": 96,
        "desktopLineHeight": 128,
        "tvOSPointSize": 112,
        "tvOSLineHeight": 128
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 80,
          "baseLineHeight": 96,
          "sizes": {
            "xSmall": {
              "pointSize": 72.941,
              "lineHeight": 88.976,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 75.294,
              "lineHeight": 91.317,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 77.647,
              "lineHeight": 93.659,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 84.706,
              "lineHeight": 100.683,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 89.412,
              "lineHeight": 107.707,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 94.118,
              "lineHeight": 112.39,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 103.529,
              "lineHeight": 121.756,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 112.941,
              "lineHeight": 133.463,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 122.353,
              "lineHeight": 142.829,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 131.765,
              "lineHeight": 154.537,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 141.176,
              "lineHeight": 163.902,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 112,
          "baseLineHeight": 128,
          "sizes": {
            "xSmall": {
              "pointSize": 102.118,
              "lineHeight": 118.634,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 105.412,
              "lineHeight": 121.756,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 108.706,
              "lineHeight": 124.878,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 118.588,
              "lineHeight": 134.244,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 125.176,
              "lineHeight": 143.61,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 131.765,
              "lineHeight": 149.854,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 144.941,
              "lineHeight": 162.341,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 158.118,
              "lineHeight": 177.951,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 171.294,
              "lineHeight": 190.439,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 184.471,
              "lineHeight": 206.049,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 197.647,
              "lineHeight": 218.537,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 112,
          "baseLineHeight": 128,
          "sizes": {
            "xSmall": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 112,
          "baseLineHeight": 128,
          "sizes": {
            "xSmall": {
              "pointSize": 102.118,
              "lineHeight": 118.634,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 105.412,
              "lineHeight": 121.756,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 108.706,
              "lineHeight": 124.878,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 112,
              "lineHeight": 128,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 118.588,
              "lineHeight": 134.244,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 125.176,
              "lineHeight": 143.61,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 131.765,
              "lineHeight": 149.854,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 144.941,
              "lineHeight": 162.341,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 158.118,
              "lineHeight": 177.951,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 171.294,
              "lineHeight": 190.439,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 184.471,
              "lineHeight": 206.049,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 197.647,
              "lineHeight": 218.537,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        }
      }
    },
    {
      "id": "display-large",
      "name": "Display large",
      "family": "heading",
      "className": ".display-large",
      "traditionalName": "Five line pica",
      "description": "Large display size for high-impact titles below the editorial mega size.",
      "appleTextStyle": "largeTitle",
      "appleTextStyleLabel": "Large Title",
      "swiftUITextStyle": "largeTitle",
      "uiKitTextStyle": "largeTitle",
      "tvOSStyle": "title1",
      "tvOSStyleLabel": "Title 1",
      "base": {
        "mobilePointSize": 58.672,
        "desktopPointSize": 80,
        "printPointSize": 40.5,
        "mobileLineHeight": 64,
        "desktopLineHeight": 96,
        "tvOSPointSize": 80,
        "tvOSLineHeight": 96
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 58.672,
          "baseLineHeight": 64,
          "sizes": {
            "xSmall": {
              "pointSize": 53.495,
              "lineHeight": 59.317,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 55.221,
              "lineHeight": 60.878,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 56.946,
              "lineHeight": 62.439,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 58.672,
              "lineHeight": 64,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 62.123,
              "lineHeight": 67.122,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 65.575,
              "lineHeight": 71.805,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 69.026,
              "lineHeight": 74.927,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 75.928,
              "lineHeight": 81.171,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 82.831,
              "lineHeight": 88.976,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 89.734,
              "lineHeight": 95.22,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 96.636,
              "lineHeight": 103.024,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 103.539,
              "lineHeight": 109.268,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 80,
          "baseLineHeight": 96,
          "sizes": {
            "xSmall": {
              "pointSize": 72.941,
              "lineHeight": 88.976,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 75.294,
              "lineHeight": 91.317,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 77.647,
              "lineHeight": 93.659,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 84.706,
              "lineHeight": 100.683,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 89.412,
              "lineHeight": 107.707,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 94.118,
              "lineHeight": 112.39,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 103.529,
              "lineHeight": 121.756,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 112.941,
              "lineHeight": 133.463,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 122.353,
              "lineHeight": 142.829,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 131.765,
              "lineHeight": 154.537,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 141.176,
              "lineHeight": 163.902,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 80,
          "baseLineHeight": 96,
          "sizes": {
            "xSmall": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 80,
          "baseLineHeight": 96,
          "sizes": {
            "xSmall": {
              "pointSize": 72.941,
              "lineHeight": 88.976,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 75.294,
              "lineHeight": 91.317,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 77.647,
              "lineHeight": 93.659,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 80,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 84.706,
              "lineHeight": 100.683,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 89.412,
              "lineHeight": 107.707,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 94.118,
              "lineHeight": 112.39,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 103.529,
              "lineHeight": 121.756,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 112.941,
              "lineHeight": 133.463,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 122.353,
              "lineHeight": 142.829,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 131.765,
              "lineHeight": 154.537,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 141.176,
              "lineHeight": 163.902,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        }
      }
    },
    {
      "id": "display",
      "name": "Display",
      "family": "heading",
      "className": ".display",
      "traditionalName": "Canon",
      "description": "Lean h1 display role and the largest semantic HTML anchor.",
      "appleTextStyle": "largeTitle",
      "appleTextStyleLabel": "Large Title",
      "swiftUITextStyle": "largeTitle",
      "uiKitTextStyle": "largeTitle",
      "tvOSStyle": "title1",
      "tvOSStyleLabel": "Title 1",
      "base": {
        "mobilePointSize": 48,
        "desktopPointSize": 64,
        "printPointSize": 32.25,
        "mobileLineHeight": 56,
        "desktopLineHeight": 72,
        "tvOSPointSize": 76,
        "tvOSLineHeight": 96
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 48,
          "baseLineHeight": 56,
          "sizes": {
            "xSmall": {
              "pointSize": 43.765,
              "lineHeight": 51.902,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 45.176,
              "lineHeight": 53.268,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 46.588,
              "lineHeight": 54.634,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 48,
              "lineHeight": 56,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 50.824,
              "lineHeight": 58.732,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 53.647,
              "lineHeight": 62.829,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 56.471,
              "lineHeight": 65.561,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 62.118,
              "lineHeight": 71.024,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 67.765,
              "lineHeight": 77.854,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 73.412,
              "lineHeight": 83.317,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 79.059,
              "lineHeight": 90.146,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 84.706,
              "lineHeight": 95.61,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 64,
          "baseLineHeight": 72,
          "sizes": {
            "xSmall": {
              "pointSize": 58.353,
              "lineHeight": 66.732,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 60.235,
              "lineHeight": 68.488,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 62.118,
              "lineHeight": 70.244,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 67.765,
              "lineHeight": 75.512,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 71.529,
              "lineHeight": 80.78,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 75.294,
              "lineHeight": 84.293,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 82.824,
              "lineHeight": 91.317,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 90.353,
              "lineHeight": 100.098,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 97.882,
              "lineHeight": 107.122,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 105.412,
              "lineHeight": 115.902,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 112.941,
              "lineHeight": 122.927,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 64,
          "baseLineHeight": 72,
          "sizes": {
            "xSmall": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 64,
              "lineHeight": 72,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 76,
          "baseLineHeight": 96,
          "sizes": {
            "xSmall": {
              "pointSize": 69.294,
              "lineHeight": 88.976,
              "pointMultiplier": 0.9118,
              "lineHeightMultiplier": 0.9268
            },
            "small": {
              "pointSize": 71.529,
              "lineHeight": 91.317,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9512
            },
            "medium": {
              "pointSize": 73.765,
              "lineHeight": 93.659,
              "pointMultiplier": 0.9706,
              "lineHeightMultiplier": 0.9756
            },
            "large": {
              "pointSize": 76,
              "lineHeight": 96,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 80.471,
              "lineHeight": 100.683,
              "pointMultiplier": 1.0588,
              "lineHeightMultiplier": 1.0488
            },
            "xxLarge": {
              "pointSize": 84.941,
              "lineHeight": 107.707,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.122
            },
            "xxxLarge": {
              "pointSize": 89.412,
              "lineHeight": 112.39,
              "pointMultiplier": 1.1765,
              "lineHeightMultiplier": 1.1707
            },
            "accessibility1": {
              "pointSize": 98.353,
              "lineHeight": 121.756,
              "pointMultiplier": 1.2941,
              "lineHeightMultiplier": 1.2683
            },
            "accessibility2": {
              "pointSize": 107.294,
              "lineHeight": 133.463,
              "pointMultiplier": 1.4118,
              "lineHeightMultiplier": 1.3902
            },
            "accessibility3": {
              "pointSize": 116.235,
              "lineHeight": 142.829,
              "pointMultiplier": 1.5294,
              "lineHeightMultiplier": 1.4878
            },
            "accessibility4": {
              "pointSize": 125.176,
              "lineHeight": 154.537,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.6098
            },
            "accessibility5": {
              "pointSize": 134.118,
              "lineHeight": 163.902,
              "pointMultiplier": 1.7647,
              "lineHeightMultiplier": 1.7073
            }
          }
        }
      }
    },
    {
      "id": "headline-large",
      "name": "Headline large",
      "family": "heading",
      "className": ".headline-large",
      "traditionalName": "Double English",
      "description": "Lean h2 role for major section headings.",
      "appleTextStyle": "title",
      "appleTextStyleLabel": "Title 1",
      "swiftUITextStyle": "title",
      "uiKitTextStyle": "title1",
      "tvOSStyle": "title2",
      "tvOSStyleLabel": "Title 2",
      "base": {
        "mobilePointSize": 32,
        "desktopPointSize": 37.328,
        "printPointSize": 18.75,
        "mobileLineHeight": 36,
        "desktopLineHeight": 44,
        "tvOSPointSize": 57,
        "tvOSLineHeight": 66
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 32,
          "baseLineHeight": 36,
          "sizes": {
            "xSmall": {
              "pointSize": 28.571,
              "lineHeight": 32.824,
              "pointMultiplier": 0.8929,
              "lineHeightMultiplier": 0.9118
            },
            "small": {
              "pointSize": 29.714,
              "lineHeight": 33.882,
              "pointMultiplier": 0.9286,
              "lineHeightMultiplier": 0.9412
            },
            "medium": {
              "pointSize": 30.857,
              "lineHeight": 34.941,
              "pointMultiplier": 0.9643,
              "lineHeightMultiplier": 0.9706
            },
            "large": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 34.286,
              "lineHeight": 39.176,
              "pointMultiplier": 1.0714,
              "lineHeightMultiplier": 1.0882
            },
            "xxLarge": {
              "pointSize": 36.571,
              "lineHeight": 41.294,
              "pointMultiplier": 1.1429,
              "lineHeightMultiplier": 1.1471
            },
            "xxxLarge": {
              "pointSize": 38.857,
              "lineHeight": 43.412,
              "pointMultiplier": 1.2143,
              "lineHeightMultiplier": 1.2059
            },
            "accessibility1": {
              "pointSize": 43.429,
              "lineHeight": 48.706,
              "pointMultiplier": 1.3571,
              "lineHeightMultiplier": 1.3529
            },
            "accessibility2": {
              "pointSize": 49.143,
              "lineHeight": 54,
              "pointMultiplier": 1.5357,
              "lineHeightMultiplier": 1.5
            },
            "accessibility3": {
              "pointSize": 54.857,
              "lineHeight": 60.353,
              "pointMultiplier": 1.7143,
              "lineHeightMultiplier": 1.6765
            },
            "accessibility4": {
              "pointSize": 60.571,
              "lineHeight": 65.647,
              "pointMultiplier": 1.8929,
              "lineHeightMultiplier": 1.8235
            },
            "accessibility5": {
              "pointSize": 66.286,
              "lineHeight": 72,
              "pointMultiplier": 2.0714,
              "lineHeightMultiplier": 2
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 37.328,
          "baseLineHeight": 44,
          "sizes": {
            "xSmall": {
              "pointSize": 33.329,
              "lineHeight": 40.118,
              "pointMultiplier": 0.8929,
              "lineHeightMultiplier": 0.9118
            },
            "small": {
              "pointSize": 34.662,
              "lineHeight": 41.412,
              "pointMultiplier": 0.9286,
              "lineHeightMultiplier": 0.9412
            },
            "medium": {
              "pointSize": 35.995,
              "lineHeight": 42.706,
              "pointMultiplier": 0.9643,
              "lineHeightMultiplier": 0.9706
            },
            "large": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 39.994,
              "lineHeight": 47.882,
              "pointMultiplier": 1.0714,
              "lineHeightMultiplier": 1.0882
            },
            "xxLarge": {
              "pointSize": 42.661,
              "lineHeight": 50.471,
              "pointMultiplier": 1.1429,
              "lineHeightMultiplier": 1.1471
            },
            "xxxLarge": {
              "pointSize": 45.327,
              "lineHeight": 53.059,
              "pointMultiplier": 1.2143,
              "lineHeightMultiplier": 1.2059
            },
            "accessibility1": {
              "pointSize": 50.659,
              "lineHeight": 59.529,
              "pointMultiplier": 1.3571,
              "lineHeightMultiplier": 1.3529
            },
            "accessibility2": {
              "pointSize": 57.325,
              "lineHeight": 66,
              "pointMultiplier": 1.5357,
              "lineHeightMultiplier": 1.5
            },
            "accessibility3": {
              "pointSize": 63.991,
              "lineHeight": 73.765,
              "pointMultiplier": 1.7143,
              "lineHeightMultiplier": 1.6765
            },
            "accessibility4": {
              "pointSize": 70.657,
              "lineHeight": 80.235,
              "pointMultiplier": 1.8929,
              "lineHeightMultiplier": 1.8235
            },
            "accessibility5": {
              "pointSize": 77.322,
              "lineHeight": 88,
              "pointMultiplier": 2.0714,
              "lineHeightMultiplier": 2
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 37.328,
          "baseLineHeight": 44,
          "sizes": {
            "xSmall": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 37.328,
              "lineHeight": 44,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 57,
          "baseLineHeight": 66,
          "sizes": {
            "xSmall": {
              "pointSize": 50.893,
              "lineHeight": 60.176,
              "pointMultiplier": 0.8929,
              "lineHeightMultiplier": 0.9118
            },
            "small": {
              "pointSize": 52.929,
              "lineHeight": 62.118,
              "pointMultiplier": 0.9286,
              "lineHeightMultiplier": 0.9412
            },
            "medium": {
              "pointSize": 54.964,
              "lineHeight": 64.059,
              "pointMultiplier": 0.9643,
              "lineHeightMultiplier": 0.9706
            },
            "large": {
              "pointSize": 57,
              "lineHeight": 66,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 61.071,
              "lineHeight": 71.824,
              "pointMultiplier": 1.0714,
              "lineHeightMultiplier": 1.0882
            },
            "xxLarge": {
              "pointSize": 65.143,
              "lineHeight": 75.706,
              "pointMultiplier": 1.1429,
              "lineHeightMultiplier": 1.1471
            },
            "xxxLarge": {
              "pointSize": 69.214,
              "lineHeight": 79.588,
              "pointMultiplier": 1.2143,
              "lineHeightMultiplier": 1.2059
            },
            "accessibility1": {
              "pointSize": 77.357,
              "lineHeight": 89.294,
              "pointMultiplier": 1.3571,
              "lineHeightMultiplier": 1.3529
            },
            "accessibility2": {
              "pointSize": 87.536,
              "lineHeight": 99,
              "pointMultiplier": 1.5357,
              "lineHeightMultiplier": 1.5
            },
            "accessibility3": {
              "pointSize": 97.714,
              "lineHeight": 110.647,
              "pointMultiplier": 1.7143,
              "lineHeightMultiplier": 1.6765
            },
            "accessibility4": {
              "pointSize": 107.893,
              "lineHeight": 120.353,
              "pointMultiplier": 1.8929,
              "lineHeightMultiplier": 1.8235
            },
            "accessibility5": {
              "pointSize": 118.071,
              "lineHeight": 132,
              "pointMultiplier": 2.0714,
              "lineHeightMultiplier": 2
            }
          }
        }
      }
    },
    {
      "id": "headline",
      "name": "Headline",
      "family": "heading",
      "className": ".headline",
      "traditionalName": "Double pica",
      "description": "Secondary headline role for dense editorial and product surfaces.",
      "appleTextStyle": "title2",
      "appleTextStyleLabel": "Title 2",
      "swiftUITextStyle": "title2",
      "uiKitTextStyle": "title2",
      "tvOSStyle": "title3",
      "tvOSStyleLabel": "Title 3",
      "base": {
        "mobilePointSize": 26,
        "desktopPointSize": 32,
        "printPointSize": 15.75,
        "mobileLineHeight": 32,
        "desktopLineHeight": 36,
        "tvOSPointSize": 48,
        "tvOSLineHeight": 56
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 26,
          "baseLineHeight": 32,
          "sizes": {
            "xSmall": {
              "pointSize": 22.455,
              "lineHeight": 27.429,
              "pointMultiplier": 0.8636,
              "lineHeightMultiplier": 0.8571
            },
            "small": {
              "pointSize": 23.636,
              "lineHeight": 28.571,
              "pointMultiplier": 0.9091,
              "lineHeightMultiplier": 0.8929
            },
            "medium": {
              "pointSize": 24.818,
              "lineHeight": 29.714,
              "pointMultiplier": 0.9545,
              "lineHeightMultiplier": 0.9286
            },
            "large": {
              "pointSize": 26,
              "lineHeight": 32,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 28.364,
              "lineHeight": 34.286,
              "pointMultiplier": 1.0909,
              "lineHeightMultiplier": 1.0714
            },
            "xxLarge": {
              "pointSize": 30.727,
              "lineHeight": 36.571,
              "pointMultiplier": 1.1818,
              "lineHeightMultiplier": 1.1429
            },
            "xxxLarge": {
              "pointSize": 33.091,
              "lineHeight": 38.857,
              "pointMultiplier": 1.2727,
              "lineHeightMultiplier": 1.2143
            },
            "accessibility1": {
              "pointSize": 40.182,
              "lineHeight": 46.857,
              "pointMultiplier": 1.5455,
              "lineHeightMultiplier": 1.4643
            },
            "accessibility2": {
              "pointSize": 46.091,
              "lineHeight": 53.714,
              "pointMultiplier": 1.7727,
              "lineHeightMultiplier": 1.6786
            },
            "accessibility3": {
              "pointSize": 52,
              "lineHeight": 59.429,
              "pointMultiplier": 2,
              "lineHeightMultiplier": 1.8571
            },
            "accessibility4": {
              "pointSize": 59.091,
              "lineHeight": 67.429,
              "pointMultiplier": 2.2727,
              "lineHeightMultiplier": 2.1071
            },
            "accessibility5": {
              "pointSize": 66.182,
              "lineHeight": 75.429,
              "pointMultiplier": 2.5455,
              "lineHeightMultiplier": 2.3571
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 32,
          "baseLineHeight": 36,
          "sizes": {
            "xSmall": {
              "pointSize": 27.636,
              "lineHeight": 30.857,
              "pointMultiplier": 0.8636,
              "lineHeightMultiplier": 0.8571
            },
            "small": {
              "pointSize": 29.091,
              "lineHeight": 32.143,
              "pointMultiplier": 0.9091,
              "lineHeightMultiplier": 0.8929
            },
            "medium": {
              "pointSize": 30.545,
              "lineHeight": 33.429,
              "pointMultiplier": 0.9545,
              "lineHeightMultiplier": 0.9286
            },
            "large": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 34.909,
              "lineHeight": 38.571,
              "pointMultiplier": 1.0909,
              "lineHeightMultiplier": 1.0714
            },
            "xxLarge": {
              "pointSize": 37.818,
              "lineHeight": 41.143,
              "pointMultiplier": 1.1818,
              "lineHeightMultiplier": 1.1429
            },
            "xxxLarge": {
              "pointSize": 40.727,
              "lineHeight": 43.714,
              "pointMultiplier": 1.2727,
              "lineHeightMultiplier": 1.2143
            },
            "accessibility1": {
              "pointSize": 49.455,
              "lineHeight": 52.714,
              "pointMultiplier": 1.5455,
              "lineHeightMultiplier": 1.4643
            },
            "accessibility2": {
              "pointSize": 56.727,
              "lineHeight": 60.429,
              "pointMultiplier": 1.7727,
              "lineHeightMultiplier": 1.6786
            },
            "accessibility3": {
              "pointSize": 64,
              "lineHeight": 66.857,
              "pointMultiplier": 2,
              "lineHeightMultiplier": 1.8571
            },
            "accessibility4": {
              "pointSize": 72.727,
              "lineHeight": 75.857,
              "pointMultiplier": 2.2727,
              "lineHeightMultiplier": 2.1071
            },
            "accessibility5": {
              "pointSize": 81.455,
              "lineHeight": 84.857,
              "pointMultiplier": 2.5455,
              "lineHeightMultiplier": 2.3571
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 32,
          "baseLineHeight": 36,
          "sizes": {
            "xSmall": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 32,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 48,
          "baseLineHeight": 56,
          "sizes": {
            "xSmall": {
              "pointSize": 41.455,
              "lineHeight": 48,
              "pointMultiplier": 0.8636,
              "lineHeightMultiplier": 0.8571
            },
            "small": {
              "pointSize": 43.636,
              "lineHeight": 50,
              "pointMultiplier": 0.9091,
              "lineHeightMultiplier": 0.8929
            },
            "medium": {
              "pointSize": 45.818,
              "lineHeight": 52,
              "pointMultiplier": 0.9545,
              "lineHeightMultiplier": 0.9286
            },
            "large": {
              "pointSize": 48,
              "lineHeight": 56,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 52.364,
              "lineHeight": 60,
              "pointMultiplier": 1.0909,
              "lineHeightMultiplier": 1.0714
            },
            "xxLarge": {
              "pointSize": 56.727,
              "lineHeight": 64,
              "pointMultiplier": 1.1818,
              "lineHeightMultiplier": 1.1429
            },
            "xxxLarge": {
              "pointSize": 61.091,
              "lineHeight": 68,
              "pointMultiplier": 1.2727,
              "lineHeightMultiplier": 1.2143
            },
            "accessibility1": {
              "pointSize": 74.182,
              "lineHeight": 82,
              "pointMultiplier": 1.5455,
              "lineHeightMultiplier": 1.4643
            },
            "accessibility2": {
              "pointSize": 85.091,
              "lineHeight": 94,
              "pointMultiplier": 1.7727,
              "lineHeightMultiplier": 1.6786
            },
            "accessibility3": {
              "pointSize": 96,
              "lineHeight": 104,
              "pointMultiplier": 2,
              "lineHeightMultiplier": 1.8571
            },
            "accessibility4": {
              "pointSize": 109.091,
              "lineHeight": 118,
              "pointMultiplier": 2.2727,
              "lineHeightMultiplier": 2.1071
            },
            "accessibility5": {
              "pointSize": 122.182,
              "lineHeight": 132,
              "pointMultiplier": 2.5455,
              "lineHeightMultiplier": 2.3571
            }
          }
        }
      }
    },
    {
      "id": "title-large",
      "name": "Title Large",
      "family": "heading",
      "className": ".title-large",
      "traditionalName": "Great primer",
      "description": "Lean h3 role for card, panel, and subsection titles.",
      "appleTextStyle": "title3",
      "appleTextStyleLabel": "Title 3",
      "swiftUITextStyle": "title3",
      "uiKitTextStyle": "title3",
      "tvOSStyle": "headline",
      "tvOSStyleLabel": "Headline",
      "base": {
        "mobilePointSize": 21.328,
        "desktopPointSize": 24,
        "printPointSize": 12,
        "mobileLineHeight": 28,
        "desktopLineHeight": 28,
        "tvOSPointSize": 38,
        "tvOSLineHeight": 46
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 21.328,
          "baseLineHeight": 28,
          "sizes": {
            "xSmall": {
              "pointSize": 18.129,
              "lineHeight": 24.64,
              "pointMultiplier": 0.85,
              "lineHeightMultiplier": 0.88
            },
            "small": {
              "pointSize": 19.195,
              "lineHeight": 25.76,
              "pointMultiplier": 0.9,
              "lineHeightMultiplier": 0.92
            },
            "medium": {
              "pointSize": 20.262,
              "lineHeight": 26.88,
              "pointMultiplier": 0.95,
              "lineHeightMultiplier": 0.96
            },
            "large": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 23.461,
              "lineHeight": 31.36,
              "pointMultiplier": 1.1,
              "lineHeightMultiplier": 1.12
            },
            "xxLarge": {
              "pointSize": 25.594,
              "lineHeight": 33.6,
              "pointMultiplier": 1.2,
              "lineHeightMultiplier": 1.2
            },
            "xxxLarge": {
              "pointSize": 27.726,
              "lineHeight": 35.84,
              "pointMultiplier": 1.3,
              "lineHeightMultiplier": 1.28
            },
            "accessibility1": {
              "pointSize": 33.058,
              "lineHeight": 42.56,
              "pointMultiplier": 1.55,
              "lineHeightMultiplier": 1.52
            },
            "accessibility2": {
              "pointSize": 39.457,
              "lineHeight": 49.28,
              "pointMultiplier": 1.85,
              "lineHeightMultiplier": 1.76
            },
            "accessibility3": {
              "pointSize": 45.855,
              "lineHeight": 57.12,
              "pointMultiplier": 2.15,
              "lineHeightMultiplier": 2.04
            },
            "accessibility4": {
              "pointSize": 52.254,
              "lineHeight": 64.96,
              "pointMultiplier": 2.45,
              "lineHeightMultiplier": 2.32
            },
            "accessibility5": {
              "pointSize": 58.652,
              "lineHeight": 72.8,
              "pointMultiplier": 2.75,
              "lineHeightMultiplier": 2.6
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 24,
          "baseLineHeight": 28,
          "sizes": {
            "xSmall": {
              "pointSize": 20.4,
              "lineHeight": 24.64,
              "pointMultiplier": 0.85,
              "lineHeightMultiplier": 0.88
            },
            "small": {
              "pointSize": 21.6,
              "lineHeight": 25.76,
              "pointMultiplier": 0.9,
              "lineHeightMultiplier": 0.92
            },
            "medium": {
              "pointSize": 22.8,
              "lineHeight": 26.88,
              "pointMultiplier": 0.95,
              "lineHeightMultiplier": 0.96
            },
            "large": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 26.4,
              "lineHeight": 31.36,
              "pointMultiplier": 1.1,
              "lineHeightMultiplier": 1.12
            },
            "xxLarge": {
              "pointSize": 28.8,
              "lineHeight": 33.6,
              "pointMultiplier": 1.2,
              "lineHeightMultiplier": 1.2
            },
            "xxxLarge": {
              "pointSize": 31.2,
              "lineHeight": 35.84,
              "pointMultiplier": 1.3,
              "lineHeightMultiplier": 1.28
            },
            "accessibility1": {
              "pointSize": 37.2,
              "lineHeight": 42.56,
              "pointMultiplier": 1.55,
              "lineHeightMultiplier": 1.52
            },
            "accessibility2": {
              "pointSize": 44.4,
              "lineHeight": 49.28,
              "pointMultiplier": 1.85,
              "lineHeightMultiplier": 1.76
            },
            "accessibility3": {
              "pointSize": 51.6,
              "lineHeight": 57.12,
              "pointMultiplier": 2.15,
              "lineHeightMultiplier": 2.04
            },
            "accessibility4": {
              "pointSize": 58.8,
              "lineHeight": 64.96,
              "pointMultiplier": 2.45,
              "lineHeightMultiplier": 2.32
            },
            "accessibility5": {
              "pointSize": 66,
              "lineHeight": 72.8,
              "pointMultiplier": 2.75,
              "lineHeightMultiplier": 2.6
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 24,
          "baseLineHeight": 28,
          "sizes": {
            "xSmall": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 24,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 38,
          "baseLineHeight": 46,
          "sizes": {
            "xSmall": {
              "pointSize": 32.3,
              "lineHeight": 40.48,
              "pointMultiplier": 0.85,
              "lineHeightMultiplier": 0.88
            },
            "small": {
              "pointSize": 34.2,
              "lineHeight": 42.32,
              "pointMultiplier": 0.9,
              "lineHeightMultiplier": 0.92
            },
            "medium": {
              "pointSize": 36.1,
              "lineHeight": 44.16,
              "pointMultiplier": 0.95,
              "lineHeightMultiplier": 0.96
            },
            "large": {
              "pointSize": 38,
              "lineHeight": 46,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 41.8,
              "lineHeight": 51.52,
              "pointMultiplier": 1.1,
              "lineHeightMultiplier": 1.12
            },
            "xxLarge": {
              "pointSize": 45.6,
              "lineHeight": 55.2,
              "pointMultiplier": 1.2,
              "lineHeightMultiplier": 1.2
            },
            "xxxLarge": {
              "pointSize": 49.4,
              "lineHeight": 58.88,
              "pointMultiplier": 1.3,
              "lineHeightMultiplier": 1.28
            },
            "accessibility1": {
              "pointSize": 58.9,
              "lineHeight": 69.92,
              "pointMultiplier": 1.55,
              "lineHeightMultiplier": 1.52
            },
            "accessibility2": {
              "pointSize": 70.3,
              "lineHeight": 80.96,
              "pointMultiplier": 1.85,
              "lineHeightMultiplier": 1.76
            },
            "accessibility3": {
              "pointSize": 81.7,
              "lineHeight": 93.84,
              "pointMultiplier": 2.15,
              "lineHeightMultiplier": 2.04
            },
            "accessibility4": {
              "pointSize": 93.1,
              "lineHeight": 106.72,
              "pointMultiplier": 2.45,
              "lineHeightMultiplier": 2.32
            },
            "accessibility5": {
              "pointSize": 104.5,
              "lineHeight": 119.6,
              "pointMultiplier": 2.75,
              "lineHeightMultiplier": 2.6
            }
          }
        }
      }
    },
    {
      "id": "title",
      "name": "Title",
      "family": "heading",
      "className": ".title",
      "traditionalName": "English",
      "description": "Lean h4 role for compact titles and repeated UI group headings.",
      "appleTextStyle": "headline",
      "appleTextStyleLabel": "Headline",
      "swiftUITextStyle": "headline",
      "uiKitTextStyle": "headline",
      "tvOSStyle": "subtitle1",
      "tvOSStyleLabel": "Subtitle 1",
      "base": {
        "mobilePointSize": 18.672,
        "desktopPointSize": 21.328,
        "printPointSize": 10.5,
        "mobileLineHeight": 28,
        "desktopLineHeight": 28,
        "tvOSPointSize": 38,
        "tvOSLineHeight": 46
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 18.672,
          "baseLineHeight": 28,
          "sizes": {
            "xSmall": {
              "pointSize": 15.377,
              "lineHeight": 24.182,
              "pointMultiplier": 0.8235,
              "lineHeightMultiplier": 0.8636
            },
            "small": {
              "pointSize": 16.475,
              "lineHeight": 25.455,
              "pointMultiplier": 0.8824,
              "lineHeightMultiplier": 0.9091
            },
            "medium": {
              "pointSize": 17.574,
              "lineHeight": 26.727,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9545
            },
            "large": {
              "pointSize": 18.672,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 20.869,
              "lineHeight": 30.545,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.0909
            },
            "xxLarge": {
              "pointSize": 23.065,
              "lineHeight": 33.091,
              "pointMultiplier": 1.2353,
              "lineHeightMultiplier": 1.1818
            },
            "xxxLarge": {
              "pointSize": 25.262,
              "lineHeight": 36.909,
              "pointMultiplier": 1.3529,
              "lineHeightMultiplier": 1.3182
            },
            "accessibility1": {
              "pointSize": 30.754,
              "lineHeight": 43.273,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.5455
            },
            "accessibility2": {
              "pointSize": 36.246,
              "lineHeight": 50.909,
              "pointMultiplier": 1.9412,
              "lineHeightMultiplier": 1.8182
            },
            "accessibility3": {
              "pointSize": 43.934,
              "lineHeight": 61.091,
              "pointMultiplier": 2.3529,
              "lineHeightMultiplier": 2.1818
            },
            "accessibility4": {
              "pointSize": 51.623,
              "lineHeight": 71.273,
              "pointMultiplier": 2.7647,
              "lineHeightMultiplier": 2.5455
            },
            "accessibility5": {
              "pointSize": 58.213,
              "lineHeight": 78.909,
              "pointMultiplier": 3.1176,
              "lineHeightMultiplier": 2.8182
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 21.328,
          "baseLineHeight": 28,
          "sizes": {
            "xSmall": {
              "pointSize": 17.564,
              "lineHeight": 24.182,
              "pointMultiplier": 0.8235,
              "lineHeightMultiplier": 0.8636
            },
            "small": {
              "pointSize": 18.819,
              "lineHeight": 25.455,
              "pointMultiplier": 0.8824,
              "lineHeightMultiplier": 0.9091
            },
            "medium": {
              "pointSize": 20.073,
              "lineHeight": 26.727,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9545
            },
            "large": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 23.837,
              "lineHeight": 30.545,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.0909
            },
            "xxLarge": {
              "pointSize": 26.346,
              "lineHeight": 33.091,
              "pointMultiplier": 1.2353,
              "lineHeightMultiplier": 1.1818
            },
            "xxxLarge": {
              "pointSize": 28.856,
              "lineHeight": 36.909,
              "pointMultiplier": 1.3529,
              "lineHeightMultiplier": 1.3182
            },
            "accessibility1": {
              "pointSize": 35.128,
              "lineHeight": 43.273,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.5455
            },
            "accessibility2": {
              "pointSize": 41.401,
              "lineHeight": 50.909,
              "pointMultiplier": 1.9412,
              "lineHeightMultiplier": 1.8182
            },
            "accessibility3": {
              "pointSize": 50.184,
              "lineHeight": 61.091,
              "pointMultiplier": 2.3529,
              "lineHeightMultiplier": 2.1818
            },
            "accessibility4": {
              "pointSize": 58.966,
              "lineHeight": 71.273,
              "pointMultiplier": 2.7647,
              "lineHeightMultiplier": 2.5455
            },
            "accessibility5": {
              "pointSize": 66.493,
              "lineHeight": 78.909,
              "pointMultiplier": 3.1176,
              "lineHeightMultiplier": 2.8182
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 21.328,
          "baseLineHeight": 28,
          "sizes": {
            "xSmall": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 21.328,
              "lineHeight": 28,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 38,
          "baseLineHeight": 46,
          "sizes": {
            "xSmall": {
              "pointSize": 31.294,
              "lineHeight": 39.727,
              "pointMultiplier": 0.8235,
              "lineHeightMultiplier": 0.8636
            },
            "small": {
              "pointSize": 33.529,
              "lineHeight": 41.818,
              "pointMultiplier": 0.8824,
              "lineHeightMultiplier": 0.9091
            },
            "medium": {
              "pointSize": 35.765,
              "lineHeight": 43.909,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9545
            },
            "large": {
              "pointSize": 38,
              "lineHeight": 46,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 42.471,
              "lineHeight": 50.182,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.0909
            },
            "xxLarge": {
              "pointSize": 46.941,
              "lineHeight": 54.364,
              "pointMultiplier": 1.2353,
              "lineHeightMultiplier": 1.1818
            },
            "xxxLarge": {
              "pointSize": 51.412,
              "lineHeight": 60.636,
              "pointMultiplier": 1.3529,
              "lineHeightMultiplier": 1.3182
            },
            "accessibility1": {
              "pointSize": 62.588,
              "lineHeight": 71.091,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.5455
            },
            "accessibility2": {
              "pointSize": 73.765,
              "lineHeight": 83.636,
              "pointMultiplier": 1.9412,
              "lineHeightMultiplier": 1.8182
            },
            "accessibility3": {
              "pointSize": 89.412,
              "lineHeight": 100.364,
              "pointMultiplier": 2.3529,
              "lineHeightMultiplier": 2.1818
            },
            "accessibility4": {
              "pointSize": 105.059,
              "lineHeight": 117.091,
              "pointMultiplier": 2.7647,
              "lineHeightMultiplier": 2.5455
            },
            "accessibility5": {
              "pointSize": 118.471,
              "lineHeight": 129.636,
              "pointMultiplier": 3.1176,
              "lineHeightMultiplier": 2.8182
            }
          }
        }
      }
    },
    {
      "id": "body",
      "name": "Body",
      "family": "body",
      "className": ".body",
      "traditionalName": "Pica",
      "description": "Lean body role for paragraphs and default readable text.",
      "appleTextStyle": "body",
      "appleTextStyleLabel": "Body",
      "swiftUITextStyle": "body",
      "uiKitTextStyle": "body",
      "tvOSStyle": "body",
      "tvOSStyleLabel": "Body",
      "base": {
        "mobilePointSize": 16,
        "desktopPointSize": 16,
        "printPointSize": 8.16,
        "mobileLineHeight": 20,
        "desktopLineHeight": 20,
        "tvOSPointSize": 29,
        "tvOSLineHeight": 36
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 16,
          "baseLineHeight": 20,
          "sizes": {
            "xSmall": {
              "pointSize": 13.176,
              "lineHeight": 17.273,
              "pointMultiplier": 0.8235,
              "lineHeightMultiplier": 0.8636
            },
            "small": {
              "pointSize": 14.118,
              "lineHeight": 18.182,
              "pointMultiplier": 0.8824,
              "lineHeightMultiplier": 0.9091
            },
            "medium": {
              "pointSize": 15.059,
              "lineHeight": 19.091,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9545
            },
            "large": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 17.882,
              "lineHeight": 21.818,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.0909
            },
            "xxLarge": {
              "pointSize": 19.765,
              "lineHeight": 23.636,
              "pointMultiplier": 1.2353,
              "lineHeightMultiplier": 1.1818
            },
            "xxxLarge": {
              "pointSize": 21.647,
              "lineHeight": 26.364,
              "pointMultiplier": 1.3529,
              "lineHeightMultiplier": 1.3182
            },
            "accessibility1": {
              "pointSize": 26.353,
              "lineHeight": 30.909,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.5455
            },
            "accessibility2": {
              "pointSize": 31.059,
              "lineHeight": 36.364,
              "pointMultiplier": 1.9412,
              "lineHeightMultiplier": 1.8182
            },
            "accessibility3": {
              "pointSize": 37.647,
              "lineHeight": 43.636,
              "pointMultiplier": 2.3529,
              "lineHeightMultiplier": 2.1818
            },
            "accessibility4": {
              "pointSize": 44.235,
              "lineHeight": 50.909,
              "pointMultiplier": 2.7647,
              "lineHeightMultiplier": 2.5455
            },
            "accessibility5": {
              "pointSize": 49.882,
              "lineHeight": 56.364,
              "pointMultiplier": 3.1176,
              "lineHeightMultiplier": 2.8182
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 16,
          "baseLineHeight": 20,
          "sizes": {
            "xSmall": {
              "pointSize": 13.176,
              "lineHeight": 17.273,
              "pointMultiplier": 0.8235,
              "lineHeightMultiplier": 0.8636
            },
            "small": {
              "pointSize": 14.118,
              "lineHeight": 18.182,
              "pointMultiplier": 0.8824,
              "lineHeightMultiplier": 0.9091
            },
            "medium": {
              "pointSize": 15.059,
              "lineHeight": 19.091,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9545
            },
            "large": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 17.882,
              "lineHeight": 21.818,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.0909
            },
            "xxLarge": {
              "pointSize": 19.765,
              "lineHeight": 23.636,
              "pointMultiplier": 1.2353,
              "lineHeightMultiplier": 1.1818
            },
            "xxxLarge": {
              "pointSize": 21.647,
              "lineHeight": 26.364,
              "pointMultiplier": 1.3529,
              "lineHeightMultiplier": 1.3182
            },
            "accessibility1": {
              "pointSize": 26.353,
              "lineHeight": 30.909,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.5455
            },
            "accessibility2": {
              "pointSize": 31.059,
              "lineHeight": 36.364,
              "pointMultiplier": 1.9412,
              "lineHeightMultiplier": 1.8182
            },
            "accessibility3": {
              "pointSize": 37.647,
              "lineHeight": 43.636,
              "pointMultiplier": 2.3529,
              "lineHeightMultiplier": 2.1818
            },
            "accessibility4": {
              "pointSize": 44.235,
              "lineHeight": 50.909,
              "pointMultiplier": 2.7647,
              "lineHeightMultiplier": 2.5455
            },
            "accessibility5": {
              "pointSize": 49.882,
              "lineHeight": 56.364,
              "pointMultiplier": 3.1176,
              "lineHeightMultiplier": 2.8182
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 16,
          "baseLineHeight": 20,
          "sizes": {
            "xSmall": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 16,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 29,
          "baseLineHeight": 36,
          "sizes": {
            "xSmall": {
              "pointSize": 23.882,
              "lineHeight": 31.091,
              "pointMultiplier": 0.8235,
              "lineHeightMultiplier": 0.8636
            },
            "small": {
              "pointSize": 25.588,
              "lineHeight": 32.727,
              "pointMultiplier": 0.8824,
              "lineHeightMultiplier": 0.9091
            },
            "medium": {
              "pointSize": 27.294,
              "lineHeight": 34.364,
              "pointMultiplier": 0.9412,
              "lineHeightMultiplier": 0.9545
            },
            "large": {
              "pointSize": 29,
              "lineHeight": 36,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 32.412,
              "lineHeight": 39.273,
              "pointMultiplier": 1.1176,
              "lineHeightMultiplier": 1.0909
            },
            "xxLarge": {
              "pointSize": 35.824,
              "lineHeight": 42.545,
              "pointMultiplier": 1.2353,
              "lineHeightMultiplier": 1.1818
            },
            "xxxLarge": {
              "pointSize": 39.235,
              "lineHeight": 47.455,
              "pointMultiplier": 1.3529,
              "lineHeightMultiplier": 1.3182
            },
            "accessibility1": {
              "pointSize": 47.765,
              "lineHeight": 55.636,
              "pointMultiplier": 1.6471,
              "lineHeightMultiplier": 1.5455
            },
            "accessibility2": {
              "pointSize": 56.294,
              "lineHeight": 65.455,
              "pointMultiplier": 1.9412,
              "lineHeightMultiplier": 1.8182
            },
            "accessibility3": {
              "pointSize": 68.235,
              "lineHeight": 78.545,
              "pointMultiplier": 2.3529,
              "lineHeightMultiplier": 2.1818
            },
            "accessibility4": {
              "pointSize": 80.176,
              "lineHeight": 91.636,
              "pointMultiplier": 2.7647,
              "lineHeightMultiplier": 2.5455
            },
            "accessibility5": {
              "pointSize": 90.412,
              "lineHeight": 101.455,
              "pointMultiplier": 3.1176,
              "lineHeightMultiplier": 2.8182
            }
          }
        }
      }
    },
    {
      "id": "footnote",
      "name": "Footnote",
      "family": "body",
      "className": ".footnote",
      "traditionalName": "Long-primer",
      "description": "Lean h6 and footnote role for secondary text.",
      "appleTextStyle": "footnote",
      "appleTextStyleLabel": "Footnote",
      "swiftUITextStyle": "footnote",
      "uiKitTextStyle": "footnote",
      "tvOSStyle": "callout",
      "tvOSStyleLabel": "Callout",
      "base": {
        "mobilePointSize": 13.328,
        "desktopPointSize": 13.328,
        "printPointSize": 6.63,
        "mobileLineHeight": 20,
        "desktopLineHeight": 20,
        "tvOSPointSize": 31,
        "tvOSLineHeight": 38
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 13.328,
          "baseLineHeight": 20,
          "sizes": {
            "xSmall": {
              "pointSize": 12.303,
              "lineHeight": 17.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "small": {
              "pointSize": 12.303,
              "lineHeight": 17.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "medium": {
              "pointSize": 12.303,
              "lineHeight": 17.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "large": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 15.378,
              "lineHeight": 22.222,
              "pointMultiplier": 1.1538,
              "lineHeightMultiplier": 1.1111
            },
            "xxLarge": {
              "pointSize": 17.429,
              "lineHeight": 24.444,
              "pointMultiplier": 1.3077,
              "lineHeightMultiplier": 1.2222
            },
            "xxxLarge": {
              "pointSize": 19.479,
              "lineHeight": 26.667,
              "pointMultiplier": 1.4615,
              "lineHeightMultiplier": 1.3333
            },
            "accessibility1": {
              "pointSize": 23.58,
              "lineHeight": 32.222,
              "pointMultiplier": 1.7692,
              "lineHeightMultiplier": 1.6111
            },
            "accessibility2": {
              "pointSize": 27.681,
              "lineHeight": 36.667,
              "pointMultiplier": 2.0769,
              "lineHeightMultiplier": 1.8333
            },
            "accessibility3": {
              "pointSize": 33.833,
              "lineHeight": 44.444,
              "pointMultiplier": 2.5385,
              "lineHeightMultiplier": 2.2222
            },
            "accessibility4": {
              "pointSize": 38.959,
              "lineHeight": 51.111,
              "pointMultiplier": 2.9231,
              "lineHeightMultiplier": 2.5556
            },
            "accessibility5": {
              "pointSize": 45.11,
              "lineHeight": 57.778,
              "pointMultiplier": 3.3846,
              "lineHeightMultiplier": 2.8889
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 13.328,
          "baseLineHeight": 20,
          "sizes": {
            "xSmall": {
              "pointSize": 12.303,
              "lineHeight": 17.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "small": {
              "pointSize": 12.303,
              "lineHeight": 17.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "medium": {
              "pointSize": 12.303,
              "lineHeight": 17.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "large": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 15.378,
              "lineHeight": 22.222,
              "pointMultiplier": 1.1538,
              "lineHeightMultiplier": 1.1111
            },
            "xxLarge": {
              "pointSize": 17.429,
              "lineHeight": 24.444,
              "pointMultiplier": 1.3077,
              "lineHeightMultiplier": 1.2222
            },
            "xxxLarge": {
              "pointSize": 19.479,
              "lineHeight": 26.667,
              "pointMultiplier": 1.4615,
              "lineHeightMultiplier": 1.3333
            },
            "accessibility1": {
              "pointSize": 23.58,
              "lineHeight": 32.222,
              "pointMultiplier": 1.7692,
              "lineHeightMultiplier": 1.6111
            },
            "accessibility2": {
              "pointSize": 27.681,
              "lineHeight": 36.667,
              "pointMultiplier": 2.0769,
              "lineHeightMultiplier": 1.8333
            },
            "accessibility3": {
              "pointSize": 33.833,
              "lineHeight": 44.444,
              "pointMultiplier": 2.5385,
              "lineHeightMultiplier": 2.2222
            },
            "accessibility4": {
              "pointSize": 38.959,
              "lineHeight": 51.111,
              "pointMultiplier": 2.9231,
              "lineHeightMultiplier": 2.5556
            },
            "accessibility5": {
              "pointSize": 45.11,
              "lineHeight": 57.778,
              "pointMultiplier": 3.3846,
              "lineHeightMultiplier": 2.8889
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 13.328,
          "baseLineHeight": 20,
          "sizes": {
            "xSmall": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 13.328,
              "lineHeight": 20,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 31,
          "baseLineHeight": 38,
          "sizes": {
            "xSmall": {
              "pointSize": 28.615,
              "lineHeight": 33.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "small": {
              "pointSize": 28.615,
              "lineHeight": 33.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "medium": {
              "pointSize": 28.615,
              "lineHeight": 33.778,
              "pointMultiplier": 0.9231,
              "lineHeightMultiplier": 0.8889
            },
            "large": {
              "pointSize": 31,
              "lineHeight": 38,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 35.769,
              "lineHeight": 42.222,
              "pointMultiplier": 1.1538,
              "lineHeightMultiplier": 1.1111
            },
            "xxLarge": {
              "pointSize": 40.538,
              "lineHeight": 46.444,
              "pointMultiplier": 1.3077,
              "lineHeightMultiplier": 1.2222
            },
            "xxxLarge": {
              "pointSize": 45.308,
              "lineHeight": 50.667,
              "pointMultiplier": 1.4615,
              "lineHeightMultiplier": 1.3333
            },
            "accessibility1": {
              "pointSize": 54.846,
              "lineHeight": 61.222,
              "pointMultiplier": 1.7692,
              "lineHeightMultiplier": 1.6111
            },
            "accessibility2": {
              "pointSize": 64.385,
              "lineHeight": 69.667,
              "pointMultiplier": 2.0769,
              "lineHeightMultiplier": 1.8333
            },
            "accessibility3": {
              "pointSize": 78.692,
              "lineHeight": 84.444,
              "pointMultiplier": 2.5385,
              "lineHeightMultiplier": 2.2222
            },
            "accessibility4": {
              "pointSize": 90.615,
              "lineHeight": 97.111,
              "pointMultiplier": 2.9231,
              "lineHeightMultiplier": 2.5556
            },
            "accessibility5": {
              "pointSize": 104.923,
              "lineHeight": 109.778,
              "pointMultiplier": 3.3846,
              "lineHeightMultiplier": 2.8889
            }
          }
        }
      }
    },
    {
      "id": "caption",
      "name": "Caption",
      "family": "body",
      "className": ".caption",
      "traditionalName": "Brevier",
      "description": "Caption role for dense metadata, image captions, and compact labels.",
      "appleTextStyle": "caption1",
      "appleTextStyleLabel": "Caption 1",
      "swiftUITextStyle": "caption",
      "uiKitTextStyle": "caption1",
      "tvOSStyle": "caption1",
      "tvOSStyleLabel": "Caption 1",
      "base": {
        "mobilePointSize": 10.672,
        "desktopPointSize": 10.672,
        "printPointSize": 5.61,
        "mobileLineHeight": 16,
        "desktopLineHeight": 16,
        "tvOSPointSize": 25,
        "tvOSLineHeight": 32
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 10.672,
          "baseLineHeight": 16,
          "sizes": {
            "xSmall": {
              "pointSize": 9.783,
              "lineHeight": 13,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "small": {
              "pointSize": 9.783,
              "lineHeight": 13,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "medium": {
              "pointSize": 9.783,
              "lineHeight": 13,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "large": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 12.451,
              "lineHeight": 19,
              "pointMultiplier": 1.1667,
              "lineHeightMultiplier": 1.1875
            },
            "xxLarge": {
              "pointSize": 14.229,
              "lineHeight": 21,
              "pointMultiplier": 1.3333,
              "lineHeightMultiplier": 1.3125
            },
            "xxxLarge": {
              "pointSize": 16.008,
              "lineHeight": 23,
              "pointMultiplier": 1.5,
              "lineHeightMultiplier": 1.4375
            },
            "accessibility1": {
              "pointSize": 19.565,
              "lineHeight": 28,
              "pointMultiplier": 1.8333,
              "lineHeightMultiplier": 1.75
            },
            "accessibility2": {
              "pointSize": 23.123,
              "lineHeight": 32,
              "pointMultiplier": 2.1667,
              "lineHeightMultiplier": 2
            },
            "accessibility3": {
              "pointSize": 28.459,
              "lineHeight": 39,
              "pointMultiplier": 2.6667,
              "lineHeightMultiplier": 2.4375
            },
            "accessibility4": {
              "pointSize": 32.905,
              "lineHeight": 44,
              "pointMultiplier": 3.0833,
              "lineHeightMultiplier": 2.75
            },
            "accessibility5": {
              "pointSize": 38.241,
              "lineHeight": 51,
              "pointMultiplier": 3.5833,
              "lineHeightMultiplier": 3.1875
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 10.672,
          "baseLineHeight": 16,
          "sizes": {
            "xSmall": {
              "pointSize": 9.783,
              "lineHeight": 13,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "small": {
              "pointSize": 9.783,
              "lineHeight": 13,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "medium": {
              "pointSize": 9.783,
              "lineHeight": 13,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "large": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 12.451,
              "lineHeight": 19,
              "pointMultiplier": 1.1667,
              "lineHeightMultiplier": 1.1875
            },
            "xxLarge": {
              "pointSize": 14.229,
              "lineHeight": 21,
              "pointMultiplier": 1.3333,
              "lineHeightMultiplier": 1.3125
            },
            "xxxLarge": {
              "pointSize": 16.008,
              "lineHeight": 23,
              "pointMultiplier": 1.5,
              "lineHeightMultiplier": 1.4375
            },
            "accessibility1": {
              "pointSize": 19.565,
              "lineHeight": 28,
              "pointMultiplier": 1.8333,
              "lineHeightMultiplier": 1.75
            },
            "accessibility2": {
              "pointSize": 23.123,
              "lineHeight": 32,
              "pointMultiplier": 2.1667,
              "lineHeightMultiplier": 2
            },
            "accessibility3": {
              "pointSize": 28.459,
              "lineHeight": 39,
              "pointMultiplier": 2.6667,
              "lineHeightMultiplier": 2.4375
            },
            "accessibility4": {
              "pointSize": 32.905,
              "lineHeight": 44,
              "pointMultiplier": 3.0833,
              "lineHeightMultiplier": 2.75
            },
            "accessibility5": {
              "pointSize": 38.241,
              "lineHeight": 51,
              "pointMultiplier": 3.5833,
              "lineHeightMultiplier": 3.1875
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 10.672,
          "baseLineHeight": 16,
          "sizes": {
            "xSmall": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 10.672,
              "lineHeight": 16,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 25,
          "baseLineHeight": 32,
          "sizes": {
            "xSmall": {
              "pointSize": 22.917,
              "lineHeight": 26,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "small": {
              "pointSize": 22.917,
              "lineHeight": 26,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "medium": {
              "pointSize": 22.917,
              "lineHeight": 26,
              "pointMultiplier": 0.9167,
              "lineHeightMultiplier": 0.8125
            },
            "large": {
              "pointSize": 25,
              "lineHeight": 32,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 29.167,
              "lineHeight": 38,
              "pointMultiplier": 1.1667,
              "lineHeightMultiplier": 1.1875
            },
            "xxLarge": {
              "pointSize": 33.333,
              "lineHeight": 42,
              "pointMultiplier": 1.3333,
              "lineHeightMultiplier": 1.3125
            },
            "xxxLarge": {
              "pointSize": 37.5,
              "lineHeight": 46,
              "pointMultiplier": 1.5,
              "lineHeightMultiplier": 1.4375
            },
            "accessibility1": {
              "pointSize": 45.833,
              "lineHeight": 56,
              "pointMultiplier": 1.8333,
              "lineHeightMultiplier": 1.75
            },
            "accessibility2": {
              "pointSize": 54.167,
              "lineHeight": 64,
              "pointMultiplier": 2.1667,
              "lineHeightMultiplier": 2
            },
            "accessibility3": {
              "pointSize": 66.667,
              "lineHeight": 78,
              "pointMultiplier": 2.6667,
              "lineHeightMultiplier": 2.4375
            },
            "accessibility4": {
              "pointSize": 77.083,
              "lineHeight": 88,
              "pointMultiplier": 3.0833,
              "lineHeightMultiplier": 2.75
            },
            "accessibility5": {
              "pointSize": 89.583,
              "lineHeight": 102,
              "pointMultiplier": 3.5833,
              "lineHeightMultiplier": 3.1875
            }
          }
        }
      }
    },
    {
      "id": "legal",
      "name": "Legal (Print)",
      "family": "body",
      "className": ".legal",
      "traditionalName": "Diamond",
      "description": "Legal and print-only small text role.",
      "appleTextStyle": "caption2",
      "appleTextStyleLabel": "Caption 2",
      "swiftUITextStyle": "caption2",
      "uiKitTextStyle": "caption2",
      "tvOSStyle": "caption2",
      "tvOSStyleLabel": "Caption 2",
      "base": {
        "mobilePointSize": 6.672,
        "desktopPointSize": 6.672,
        "printPointSize": 3.57,
        "mobileLineHeight": 12,
        "desktopLineHeight": 12,
        "tvOSPointSize": 23,
        "tvOSLineHeight": 30
      },
      "platforms": {
        "iOS": {
          "baseMode": "mobile",
          "basePointSize": 6.672,
          "baseLineHeight": 12,
          "sizes": {
            "xSmall": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 7.885,
              "lineHeight": 16.615,
              "pointMultiplier": 1.1818,
              "lineHeightMultiplier": 1.3846
            },
            "xxLarge": {
              "pointSize": 9.098,
              "lineHeight": 18.462,
              "pointMultiplier": 1.3636,
              "lineHeightMultiplier": 1.5385
            },
            "xxxLarge": {
              "pointSize": 10.311,
              "lineHeight": 20.308,
              "pointMultiplier": 1.5455,
              "lineHeightMultiplier": 1.6923
            },
            "accessibility1": {
              "pointSize": 12.131,
              "lineHeight": 23.077,
              "pointMultiplier": 1.8182,
              "lineHeightMultiplier": 1.9231
            },
            "accessibility2": {
              "pointSize": 14.557,
              "lineHeight": 27.692,
              "pointMultiplier": 2.1818,
              "lineHeightMultiplier": 2.3077
            },
            "accessibility3": {
              "pointSize": 17.59,
              "lineHeight": 32.308,
              "pointMultiplier": 2.6364,
              "lineHeightMultiplier": 2.6923
            },
            "accessibility4": {
              "pointSize": 20.623,
              "lineHeight": 37.846,
              "pointMultiplier": 3.0909,
              "lineHeightMultiplier": 3.1538
            },
            "accessibility5": {
              "pointSize": 24.262,
              "lineHeight": 44.308,
              "pointMultiplier": 3.6364,
              "lineHeightMultiplier": 3.6923
            }
          }
        },
        "iPadOS": {
          "baseMode": "desktop",
          "basePointSize": 6.672,
          "baseLineHeight": 12,
          "sizes": {
            "xSmall": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 7.885,
              "lineHeight": 16.615,
              "pointMultiplier": 1.1818,
              "lineHeightMultiplier": 1.3846
            },
            "xxLarge": {
              "pointSize": 9.098,
              "lineHeight": 18.462,
              "pointMultiplier": 1.3636,
              "lineHeightMultiplier": 1.5385
            },
            "xxxLarge": {
              "pointSize": 10.311,
              "lineHeight": 20.308,
              "pointMultiplier": 1.5455,
              "lineHeightMultiplier": 1.6923
            },
            "accessibility1": {
              "pointSize": 12.131,
              "lineHeight": 23.077,
              "pointMultiplier": 1.8182,
              "lineHeightMultiplier": 1.9231
            },
            "accessibility2": {
              "pointSize": 14.557,
              "lineHeight": 27.692,
              "pointMultiplier": 2.1818,
              "lineHeightMultiplier": 2.3077
            },
            "accessibility3": {
              "pointSize": 17.59,
              "lineHeight": 32.308,
              "pointMultiplier": 2.6364,
              "lineHeightMultiplier": 2.6923
            },
            "accessibility4": {
              "pointSize": 20.623,
              "lineHeight": 37.846,
              "pointMultiplier": 3.0909,
              "lineHeightMultiplier": 3.1538
            },
            "accessibility5": {
              "pointSize": 24.262,
              "lineHeight": 44.308,
              "pointMultiplier": 3.6364,
              "lineHeightMultiplier": 3.6923
            }
          }
        },
        "macOS": {
          "baseMode": "desktop",
          "basePointSize": 6.672,
          "baseLineHeight": 12,
          "sizes": {
            "xSmall": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxLarge": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xxxLarge": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility1": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility2": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility3": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility4": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "accessibility5": {
              "pointSize": 6.672,
              "lineHeight": 12,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            }
          }
        },
        "tvOS": {
          "baseMode": "tvOS",
          "basePointSize": 23,
          "baseLineHeight": 30,
          "sizes": {
            "xSmall": {
              "pointSize": 23,
              "lineHeight": 30,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "small": {
              "pointSize": 23,
              "lineHeight": 30,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "medium": {
              "pointSize": 23,
              "lineHeight": 30,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "large": {
              "pointSize": 23,
              "lineHeight": 30,
              "pointMultiplier": 1,
              "lineHeightMultiplier": 1
            },
            "xLarge": {
              "pointSize": 27.182,
              "lineHeight": 41.538,
              "pointMultiplier": 1.1818,
              "lineHeightMultiplier": 1.3846
            },
            "xxLarge": {
              "pointSize": 31.364,
              "lineHeight": 46.154,
              "pointMultiplier": 1.3636,
              "lineHeightMultiplier": 1.5385
            },
            "xxxLarge": {
              "pointSize": 35.545,
              "lineHeight": 50.769,
              "pointMultiplier": 1.5455,
              "lineHeightMultiplier": 1.6923
            },
            "accessibility1": {
              "pointSize": 41.818,
              "lineHeight": 57.692,
              "pointMultiplier": 1.8182,
              "lineHeightMultiplier": 1.9231
            },
            "accessibility2": {
              "pointSize": 50.182,
              "lineHeight": 69.231,
              "pointMultiplier": 2.1818,
              "lineHeightMultiplier": 2.3077
            },
            "accessibility3": {
              "pointSize": 60.636,
              "lineHeight": 80.769,
              "pointMultiplier": 2.6364,
              "lineHeightMultiplier": 2.6923
            },
            "accessibility4": {
              "pointSize": 71.091,
              "lineHeight": 94.615,
              "pointMultiplier": 3.0909,
              "lineHeightMultiplier": 3.1538
            },
            "accessibility5": {
              "pointSize": 83.636,
              "lineHeight": 110.769,
              "pointMultiplier": 3.6364,
              "lineHeightMultiplier": 3.6923
            }
          }
        }
      }
    }
  ]
};
