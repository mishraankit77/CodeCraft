(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/CodeCraft/lib/auth-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CodeCraft/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CodeCraft/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthProvider({ children }) {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[login]": async (email, password)=>{
            // Simulate API call
            await new Promise({
                "AuthProvider.useCallback[login]": (resolve)=>setTimeout(resolve, 500)
            }["AuthProvider.useCallback[login]"]);
            if (email && password) {
                setUser({
                    id: "1",
                    name: email.split("@")[0],
                    email,
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
                    points: 2450,
                    problemsSolved: 42,
                    articlesPublished: 3,
                    questionsAnswered: 18,
                    role: "user"
                });
            }
        }
    }["AuthProvider.useCallback[login]"], []);
    const signup = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[signup]": async (name, email, password)=>{
            // Simulate API call
            await new Promise({
                "AuthProvider.useCallback[signup]": (resolve)=>setTimeout(resolve, 500)
            }["AuthProvider.useCallback[signup]"]);
            if (name && email && password) {
                setUser({
                    id: Math.random().toString(),
                    name,
                    email,
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
                    points: 0,
                    problemsSolved: 0,
                    articlesPublished: 0,
                    questionsAnswered: 0,
                    role: "user"
                });
            }
        }
    }["AuthProvider.useCallback[signup]"], []);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[logout]": ()=>{
            setUser(null);
        }
    }["AuthProvider.useCallback[logout]"], []);
    const updateUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthProvider.useCallback[updateUser]": (updates)=>{
            setUser({
                "AuthProvider.useCallback[updateUser]": (prev)=>prev ? {
                        ...prev,
                        ...updates
                    } : null
            }["AuthProvider.useCallback[updateUser]"]);
        }
    }["AuthProvider.useCallback[updateUser]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: {
            user,
            isAuthenticated: !!user,
            login,
            signup,
            logout,
            updateUser
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/CodeCraft/lib/auth-context.tsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
_s(AuthProvider, "LOpA0YkwSdvgZQRrXl/nAzp8xP4=");
_c = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/CodeCraft/lib/data-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataProvider",
    ()=>DataProvider,
    "useData",
    ()=>useData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CodeCraft/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/CodeCraft/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const DataContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const mockProblems = [
    {
        id: "1",
        title: "Two Sum",
        description: "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. You may assume each input has exactly one solution.",
        difficulty: "Easy",
        category: "Array",
        solved: 5234,
        submissions: 12543,
        acceptance: 41.7,
        examples: [
            {
                input: "nums = [2,7,11,15], target = 9",
                output: "[0,1]",
                explanation: "nums[0] + nums[1] == 9, so return [0, 1]"
            },
            {
                input: "nums = [3,2,4], target = 6",
                output: "[1,2]",
                explanation: "nums[1] + nums[2] == 6, so return [1, 2]"
            }
        ],
        constraints: [
            "2 <= nums.length <= 10^4",
            "-10^9 <= nums[i] <= 10^9",
            "-10^9 <= target <= 10^9"
        ],
        likes: 856
    },
    {
        id: "2",
        title: "Longest Substring Without Repeating Characters",
        description: "Given a string s, find the length of the longest substring without repeating characters.",
        difficulty: "Medium",
        category: "String",
        solved: 4321,
        submissions: 8234,
        acceptance: 52.4,
        examples: [
            {
                input: 's = "abcabcbb"',
                output: "3",
                explanation: 'The answer is "abc", with the length of 3'
            },
            {
                input: 's = "bbbbb"',
                output: "1",
                explanation: 'The answer is "b", with the length of 1'
            }
        ],
        constraints: [
            "0 <= s.length <= 5 * 10^4",
            "s consists of English letters"
        ],
        likes: 645
    },
    {
        id: "3",
        title: "Binary Tree Maximum Path Sum",
        description: "A path in a binary tree is a sequence of nodes where each pair is connected by an edge. Find the maximum path sum.",
        difficulty: "Hard",
        category: "Tree",
        solved: 1234,
        submissions: 5643,
        acceptance: 21.9,
        examples: [
            {
                input: "root = [1,2,3]",
                output: "6",
                explanation: "The optimal path is 2 -> 1 -> 3 with a path sum of 2 + 1 + 3 = 6"
            }
        ],
        constraints: [
            "The number of nodes in the tree is in the range [1, 3 * 10^4]"
        ],
        likes: 432
    }
];
const mockArticles = [
    {
        id: "1",
        title: "Mastering Dynamic Programming: A Complete Guide",
        content: "# Mastering Dynamic Programming\n\nDynamic Programming is a technique used in computer science to solve problems by breaking them into overlapping subproblems and storing the results to avoid redundant calculations.\n\n## Key Concepts\n- Optimal Substructure\n- Overlapping Subproblems\n- Memoization vs Tabulation\n\n## Common Applications\n1. Fibonacci Sequences\n2. Longest Common Subsequence\n3. 0/1 Knapsack Problem",
        author: {
            name: "Alex Chen",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex",
            id: "1"
        },
        category: "Algorithms",
        likes: 324,
        comments: 28,
        views: 2341,
        readTime: 12,
        createdAt: "2024-12-09",
        tags: [
            "Dynamic Programming",
            "Algorithms",
            "Optimization"
        ]
    },
    {
        id: "2",
        title: "React Hooks Best Practices",
        content: "# React Hooks Best Practices\n\nReact Hooks revolutionized how we write functional components. Learn the best practices for using them effectively.\n\n## Rules of Hooks\n1. Only call Hooks at the top level\n2. Only call Hooks from React functions\n\n## Common Patterns\n- Custom Hooks for logic reuse\n- useEffect for side effects\n- useReducer for complex state",
        author: {
            name: "Sarah Williams",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
            id: "2"
        },
        category: "Web Development",
        likes: 512,
        comments: 45,
        views: 3821,
        readTime: 8,
        createdAt: "2024-12-08",
        tags: [
            "React",
            "Hooks",
            "JavaScript"
        ]
    }
];
const mockQuestions = [
    {
        id: "1",
        title: "What is the time complexity of Binary Search?",
        description: "I understand Binary Search works, but what exactly is its time complexity and why?",
        author: {
            name: "John Developer",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john",
            id: "1"
        },
        tags: [
            "Binary Search",
            "Time Complexity",
            "Algorithms"
        ],
        votes: 42,
        answers: 3,
        views: 234,
        createdAt: "2024-12-10"
    }
];
const mockAnswers = new Map([
    [
        "1",
        [
            {
                id: "1",
                questionId: "1",
                content: "Binary Search has O(log n) time complexity because it eliminates half of the remaining elements with each comparison. Here's why:\n\n1. Start with n elements\n2. After 1st comparison: n/2 elements remain\n3. After 2nd comparison: n/4 elements remain\n4. Continue until 1 element remains\n\nThis logarithmic behavior is the key!",
                author: {
                    name: "Expert Dev",
                    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=expert",
                    id: "2"
                },
                votes: 58,
                isAccepted: true,
                createdAt: "2024-12-10"
            }
        ]
    ]
]);
function DataProvider({ children }) {
    _s();
    const [problems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(mockProblems);
    const [articles, setArticles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(mockArticles);
    const [questions, setQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(mockQuestions);
    const [answers, setAnswers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(mockAnswers);
    const [userProblems, setUserProblems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [userLikedArticles, setUserLikedArticles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [userLikedQuestions, setUserLikedQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const solveProblem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[solveProblem]": (problemId)=>{
            setUserProblems({
                "DataProvider.useCallback[solveProblem]": (prev)=>new Set([
                        ...prev,
                        problemId
                    ])
            }["DataProvider.useCallback[solveProblem]"]);
        }
    }["DataProvider.useCallback[solveProblem]"], []);
    const toggleArticleLike = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[toggleArticleLike]": (articleId)=>{
            setUserLikedArticles({
                "DataProvider.useCallback[toggleArticleLike]": (prev)=>{
                    const newSet = new Set(prev);
                    if (newSet.has(articleId)) {
                        newSet.delete(articleId);
                        setArticles({
                            "DataProvider.useCallback[toggleArticleLike]": (a)=>a.map({
                                    "DataProvider.useCallback[toggleArticleLike]": (article)=>article.id === articleId ? {
                                            ...article,
                                            likes: article.likes - 1
                                        } : article
                                }["DataProvider.useCallback[toggleArticleLike]"])
                        }["DataProvider.useCallback[toggleArticleLike]"]);
                    } else {
                        newSet.add(articleId);
                        setArticles({
                            "DataProvider.useCallback[toggleArticleLike]": (a)=>a.map({
                                    "DataProvider.useCallback[toggleArticleLike]": (article)=>article.id === articleId ? {
                                            ...article,
                                            likes: article.likes + 1
                                        } : article
                                }["DataProvider.useCallback[toggleArticleLike]"])
                        }["DataProvider.useCallback[toggleArticleLike]"]);
                    }
                    return newSet;
                }
            }["DataProvider.useCallback[toggleArticleLike]"]);
        }
    }["DataProvider.useCallback[toggleArticleLike]"], []);
    const toggleQuestionLike = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[toggleQuestionLike]": (questionId)=>{
            setUserLikedQuestions({
                "DataProvider.useCallback[toggleQuestionLike]": (prev)=>{
                    const newSet = new Set(prev);
                    if (newSet.has(questionId)) {
                        newSet.delete(questionId);
                        setQuestions({
                            "DataProvider.useCallback[toggleQuestionLike]": (q)=>q.map({
                                    "DataProvider.useCallback[toggleQuestionLike]": (question)=>question.id === questionId ? {
                                            ...question,
                                            votes: question.votes - 1
                                        } : question
                                }["DataProvider.useCallback[toggleQuestionLike]"])
                        }["DataProvider.useCallback[toggleQuestionLike]"]);
                    } else {
                        newSet.add(questionId);
                        setQuestions({
                            "DataProvider.useCallback[toggleQuestionLike]": (q)=>q.map({
                                    "DataProvider.useCallback[toggleQuestionLike]": (question)=>question.id === questionId ? {
                                            ...question,
                                            votes: question.votes + 1
                                        } : question
                                }["DataProvider.useCallback[toggleQuestionLike]"])
                        }["DataProvider.useCallback[toggleQuestionLike]"]);
                    }
                    return newSet;
                }
            }["DataProvider.useCallback[toggleQuestionLike]"]);
        }
    }["DataProvider.useCallback[toggleQuestionLike]"], []);
    const publishArticle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[publishArticle]": (article)=>{
            const newArticle = {
                ...article,
                id: Math.random().toString(),
                createdAt: new Date().toISOString().split("T")[0],
                views: 0
            };
            setArticles({
                "DataProvider.useCallback[publishArticle]": (prev)=>[
                        newArticle,
                        ...prev
                    ]
            }["DataProvider.useCallback[publishArticle]"]);
        }
    }["DataProvider.useCallback[publishArticle]"], []);
    const askQuestion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[askQuestion]": (question)=>{
            const newQuestion = {
                ...question,
                id: Math.random().toString(),
                createdAt: new Date().toISOString().split("T")[0],
                views: 0,
                answers: 0
            };
            setQuestions({
                "DataProvider.useCallback[askQuestion]": (prev)=>[
                        newQuestion,
                        ...prev
                    ]
            }["DataProvider.useCallback[askQuestion]"]);
        }
    }["DataProvider.useCallback[askQuestion]"], []);
    const answerQuestion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataProvider.useCallback[answerQuestion]": (questionId, answer)=>{
            const newAnswer = {
                ...answer,
                id: Math.random().toString(),
                createdAt: new Date().toISOString().split("T")[0]
            };
            setAnswers({
                "DataProvider.useCallback[answerQuestion]": (prev)=>new Map([
                        ...prev,
                        [
                            questionId,
                            [
                                ...prev.get(questionId) || [],
                                newAnswer
                            ]
                        ]
                    ])
            }["DataProvider.useCallback[answerQuestion]"]);
            setQuestions({
                "DataProvider.useCallback[answerQuestion]": (prev)=>prev.map({
                        "DataProvider.useCallback[answerQuestion]": (q)=>q.id === questionId ? {
                                ...q,
                                answers: q.answers + 1
                            } : q
                    }["DataProvider.useCallback[answerQuestion]"])
            }["DataProvider.useCallback[answerQuestion]"]);
        }
    }["DataProvider.useCallback[answerQuestion]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DataContext.Provider, {
        value: {
            problems,
            articles,
            questions,
            answers,
            userProblems,
            userLikedArticles,
            userLikedQuestions,
            solveProblem,
            toggleArticleLike,
            toggleQuestionLike,
            publishArticle,
            askQuestion,
            answerQuestion
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Desktop/CodeCraft/lib/data-context.tsx",
        lineNumber: 278,
        columnNumber: 5
    }, this);
}
_s(DataProvider, "vPNXoWrYPdQxLCpmiF1BQgxp6ac=");
_c = DataProvider;
function useData() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$CodeCraft$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(DataContext);
    if (context === undefined) {
        throw new Error("useData must be used within DataProvider");
    }
    return context;
}
_s1(useData, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "DataProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Desktop_CodeCraft_lib_d546d60a._.js.map