var DSA_DATA = [
        {
          slug: "best-time-to-buy-sell-stock",
          title: {
            vi: "Thời Điểm Mua Bán Cổ Phiếu Tốt Nhất",
            en: "Best Time to Buy and Sell Stock",
          },
          pattern: "greedy",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["fpt", "momo"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho mảng \`prices\`, \`prices[i]\` l\xe0 gi\xe1 cổ phiếu ng\xe0y thứ i. Bạn chỉ được mua một lần v\xe0 b\xe1n một lần sau đ\xf3. Trả về lợi nhuận lớn nhất; nếu kh\xf4ng thể c\xf3 lời th\xec trả về 0.

\`\`\`ts
prices = [7,1,5,3,6,4] → 5   // mua ng\xe0y gi\xe1 1, b\xe1n ng\xe0y gi\xe1 6
prices = [7,6,4,3,1]   → 0   // gi\xe1 chỉ giảm → kh\xf4ng mua
\`\`\`

\xdd ch\xednh: lướt một lần, lu\xf4n nhớ gi\xe1 thấp nhất đ\xe3 gặp (ng\xe0y mua tốt nhất tới hiện tại). Mỗi ng\xe0y thử b\xe1n: lời = gi\xe1 h\xf4m nay − gi\xe1 thấp nhất. Đ\xe2y l\xe0 lựa chọn tốt-tại-chỗ kiểu tham lam (Greedy).`,
            bruteForce: {
              code: `function maxProfitNaive(prices: number[]): number {
  let best = 0
  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      best = Math.max(best, prices[j] - prices[i])  // mua ng\xe0y i, b\xe1n ng\xe0y j
    }
  }
  return best
}`,
              bigO: "O(n²) time, O(1) space",
              why: "Cách này thử mọi cặp ngày mua-bán → hai vòng lồng nhau O(n²). Chỉ cần nhớ giá thấp nhất tính tới hiện tại là đủ, giảm về một lần quét O(n).",
            },
            optimal: {
              code: `function maxProfit(prices: number[]): number {
  let minPrice = Infinity
  let maxProfit = 0

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price              // ng\xe0y mua tốt nhất tới hiện tại
    } else if (price - minPrice > maxProfit) {
      maxProfit = price - minPrice  // b\xe1n h\xf4m nay c\xf3 lời hơn kh\xf4ng?
    }
  }

  return maxProfit
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                'Một lần quét, giữ hai biến: giá thấp nhất đã thấy và lợi nhuận lớn nhất. Tại mỗi ngày, hoặc cập nhật giá mua thấp hơn, hoặc thử chốt lời. Lựa chọn tham lam "mua ở đáy thấp nhất tới hiện tại" cho ra kết quả tối ưu mà không cần lưu bảng dp.',
            },
            walkthrough: [
              {
                description: "price=7: 7 < Infinity → minPrice=7.",
                codeLineHighlight: 6,
                state: { price: 7, minPrice: 7, maxProfit: 0 },
              },
              {
                description: "price=1: 1 < 7 → minPrice=1.",
                codeLineHighlight: 6,
                state: { price: 1, minPrice: 1, maxProfit: 0 },
              },
              {
                description: "price=5: 5-1=4 > 0 → maxProfit=4.",
                codeLineHighlight: 8,
                state: { price: 5, minPrice: 1, maxProfit: 4 },
              },
              {
                description:
                  "price=6: 6-1=5 > 4 → maxProfit=5. (price=3,4 không vượt được).",
                codeLineHighlight: 8,
                state: { price: 6, minPrice: 1, maxProfit: 5 },
              },
              {
                description: "Hết mảng → trả về maxProfit=5.",
                codeLineHighlight: 12,
                state: { result: 5 },
              },
            ],
            edgeCases: [
              "Mảng rỗng hoặc một ngày → không bán được → 0.",
              "Giá giảm liên tục [7,6,4,3,1] → không lần nào có lời → 0.",
              "Giá tăng liên tục → lời = giá cuối − giá đầu.",
              "Giá thấp nhất nằm ở cuối → không kịp bán sau đó → vẫn dùng đáy trước đó.",
            ],
            vnNote:
              'Biến thể: Best Time II cho mua-bán nhiều lần — tham lam cộng mọi đoạn giá tăng. Bản "có phí giao dịch" hoặc "cooldown" thì chuyển sang quy hoạch động. Nắm bản gốc trước.',
            relatedProblems: ["jump-game"],
            relatedQaSlugs: [
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Tham lam (Greedy)",
              url: "https://wiki.vnoi.info/algo/greedy-new",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Best Time to Buy and Sell Stock (giải thích)",
              url: "https://neetcode.io/solutions/best-time-to-buy-and-sell-stock",
              type: "article",
              lang: "en",
            },
            {
              label: "LeetCode — Best Time to Buy and Sell Stock #121",
              url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "binary-search-classic",
          title: { vi: "Tìm Kiếm Nhị Phân Cổ Điển", en: "Binary Search" },
          pattern: "binary-search",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["fpt"],
          estimatedMinutes: 12,
          premium: !1,
          sections: {
            intro: `Cho bạn một mảng số nguy\xean \`nums\` đ\xe3 sắp xếp tăng dần v\xe0 số nguy\xean \`target\`. T\xecm chỉ số của \`target\` trong mảng. Nếu kh\xf4ng c\xf3, trả về \`-1\`.

V\xed dụ:
\`\`\`ts
nums = [-1, 0, 3, 5, 9, 12], target = 9
output = 4  // nums[4] = 9

nums = [-1, 0, 3, 5, 9, 12], target = 2
output = -1  // 2 kh\xf4ng c\xf3 trong mảng
\`\`\`

T\xecm kiếm nhị ph\xe2n cắt đ\xf4i kh\xf4ng gian t\xecm kiếm mỗi bước — đ\xe2y l\xe0 c\xe1ch biến O(n) th\xe0nh O(log n). Chỉ \xe1p dụng được khi mảng đ\xe3 sắp xếp.`,
            bruteForce: {
              code: `function search(nums: number[], target: number): number {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) return i
  }
  return -1
}`,
              bigO: "O(n) time, O(1) space",
              why: "Duyệt tuần tự từ đầu đến cuối — bỏ qua hoàn toàn thông tin mảng đã sắp xếp. Với n=10⁶ phần tử, tìm kiếm nhị phân chỉ cần ~20 bước thay vì 10⁶ bước.",
            },
            optimal: {
              code: `function search(nums: number[], target: number): number {
  let low = 0
  let high = nums.length - 1
  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    if (nums[mid] === target) return mid
    if (nums[mid] < target) low = mid + 1   // target nằm nửa phải
    else high = mid - 1                      // target nằm nửa tr\xe1i
  }
  return -1
}`,
              bigO: "O(log n) time, O(1) space",
              insight:
                "Cách tối ưu: mỗi bước so sánh phần tử giữa với target, loại bỏ nửa không cần thiết. Sau log₂(n) bước, không gian tìm kiếm thu về 0. Dùng `Math.floor((low + high) / 2)` thay vì `(low + high) >> 1` để tránh integer overflow ở ngôn ngữ khác.",
            },
            walkthrough: [
              {
                description:
                  "nums=[-1,0,3,5,9,12], target=9. low=0, high=5. mid=2, nums[2]=3 < 9 → low=3.",
                codeLineHighlight: 6,
                state: { low: 0, high: 5, mid: 2, midVal: 3, action: "low=3" },
              },
              {
                description:
                  "low=3, high=5. mid=4, nums[4]=9 === target → return 4.",
                codeLineHighlight: 5,
                state: { low: 3, high: 5, mid: 4, midVal: 9, result: 4 },
              },
            ],
            edgeCases: [
              "Mảng 1 phần tử — low=high=0, mid=0, so sánh một lần duy nhất.",
              "Target nhỏ hơn mọi phần tử — high sẽ về -1 trước khi low, vòng lặp kết thúc, return -1.",
              "Target lớn hơn mọi phần tử — low sẽ vượt quá high, return -1.",
              "Mảng rỗng — high=-1 < low=0 ngay từ đầu, vòng lặp không chạy, return -1.",
              "Phần tử trùng nhau — đề không đảm bảo phần tử duy nhất, nhưng tìm kiếm nhị phân cổ điển chỉ trả về 1 chỉ số bất kỳ.",
            ],
            vnNote:
              'Câu hỏi hay đi kèm: "Giải thích tại sao dùng Math.floor thay vì (low+high)/2 không có floor?" và "Điều kiện while là low<=high hay low<high?" — hai điểm sai phổ biến nhất.',
            relatedProblems: [
              "search-insert-position",
              "find-min-in-rotated-sorted",
              "search-in-rotated-sorted",
            ],
            relatedQaSlugs: [
              "13004-off-by-one-trong-binary-search-dung-left-right-hay-left-right",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Binary Search",
              url: "https://www.youtube.com/watch?v=s4DPM8ct1pI",
              type: "video",
              lang: "en",
              note: "phút 0-7",
            },
            {
              label: "LeetCode — Binary Search",
              url: "https://leetcode.com/problems/binary-search/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Binary Search visualization",
              url: "https://visualgo.net/en/bst",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "binary-tree-level-order-traversal",
          title: {
            vi: "Duyệt Cây Nhị Phân Theo Từng Tầng",
            en: "Binary Tree Level Order Traversal",
          },
          pattern: "bfs",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["tiki", "momo"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho gốc \`root\` của một c\xe2y nhị ph\xe2n. Trả về danh s\xe1ch c\xe1c tầng theo thứ tự từ tr\xean xuống dưới — mỗi tầng l\xe0 một mảng gi\xe1 trị c\xe1c n\xfat tại tầng đ\xf3 (từ tr\xe1i sang phải).

V\xed dụ:
\`\`\`ts
//       3
//      / \\
//     9  20
//       /  \\
//      15    7

root = [3, 9, 20, null, null, 15, 7]
output = [[3], [9, 20], [15, 7]]

root = [1]
output = [[1]]

root = null
output = []
\`\`\`

Kết quả l\xe0 mảng 2 chiều — mỗi phần tử l\xe0 một tầng (level) của c\xe2y.`,
            bruteForce: {
              code: `// DFS với tham số depth — c\xe1ch n\xe0y đ\xfang nhưng \xedt trực quan hơn BFS
function levelOrder(root: TreeNode | null): number[][] {
  const result: number[][] = []
  function dfs(node: TreeNode | null, depth: number) {
    if (!node) return
    if (result.length === depth) result.push([])
    result[depth].push(node.val)
    dfs(node.left, depth + 1)
    dfs(node.right, depth + 1)
  }
  dfs(root, 0)
  return result
}`,
              bigO: "O(n) time, O(h) space — h là chiều cao cây",
              why: "DFS có thể giải được nhưng trực giác kém hơn: phải dùng tham số depth để nhét đúng tầng. BFS tự nhiên xử lý từng tầng vì hàng đợi (queue) duyệt theo chiều rộng.",
            },
            optimal: {
              code: `// Định nghĩa TreeNode theo LeetCode
// class TreeNode { val: number; left: TreeNode | null; right: TreeNode | null }

function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return []
  const result: number[][] = []
  const queue: TreeNode[] = [root]

  while (queue.length > 0) {
    const levelSize = queue.length  // số n\xfat ở tầng hiện tại
    const level: number[] = []

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!
      level.push(node.val)
      if (node.left) queue.push(node.left)
      if (node.right) queue.push(node.right)
    }
    result.push(level)
  }
  return result
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                "BFS dùng hàng đợi (queue) là cách tự nhiên nhất để duyệt cây theo tầng. Trick quan trọng: snapshot `levelSize = queue.length` trước vòng lặp trong — đây là số nút của tầng hiện tại. Các nút con được đẩy vào queue nhưng chưa xử lý ở tầng này, đảm bảo tách biệt từng tầng. Giải pháp tối ưu cả về time lẫn code clarity.",
            },
            walkthrough: [
              {
                description:
                  "root=3. queue=[3]. Vòng lặp ngoài bắt đầu: levelSize=1.",
                codeLineHighlight: 6,
                state: { queue: [3], levelSize: 1 },
              },
              {
                description:
                  "Xử lý 3: level=[3]. Thêm con trái=9, con phải=20. queue=[9,20]. result=[[3]].",
                codeLineHighlight: 11,
                state: { queue: [9, 20], level: [3], result: [[3]] },
              },
              {
                description:
                  "Vòng lặp ngoài lần 2: levelSize=2. Xử lý 9: level=[9], không có con. Xử lý 20: level=[9,20], thêm 15 và 7. queue=[15,7].",
                codeLineHighlight: 8,
                state: {
                  queue: [15, 7],
                  level: [9, 20],
                  result: [[3], [9, 20]],
                },
              },
              {
                description:
                  "Vòng lặp ngoài lần 3: levelSize=2. Xử lý 15: level=[15], không con. Xử lý 7: level=[15,7], không con. queue=[]. result=[[3],[9,20],[15,7]].",
                codeLineHighlight: 8,
                state: {
                  queue: [],
                  level: [15, 7],
                  result: [[3], [9, 20], [15, 7]],
                },
              },
              {
                description:
                  "queue rỗng → thoát vòng while. Trả về [[3],[9,20],[15,7]].",
                codeLineHighlight: 17,
                state: { output: [[3], [9, 20], [15, 7]] },
              },
            ],
            edgeCases: [
              "root=null: trả về [] ngay lập tức.",
              "Cây 1 nút: output=[[root.val]].",
              "Cây lệch trái hoàn toàn (chuỗi đơn): mỗi tầng chỉ có 1 phần tử, output gồm n mảng 1 phần tử.",
              "Cây cân bằng hoàn hảo: tầng cuối có n/2 nút — queue.length đạt max ở tầng cuối.",
              "`queue.shift()` có O(n) cost trong JS vì dịch chuyển mảng — với n lớn (10⁴+) cần dùng mảng với con trỏ head thay vì shift() để tối ưu.",
            ],
            vnNote:
              'Biến thể hay gặp: "zigzag level order" (duyệt xen kẽ trái-phải-trái), "Bottom-Up Level Order" — chỉ cần reverse kết quả cuối cùng. Cả hai biến thể đều dùng cùng BFS cốt lõi.',
            relatedProblems: ["number-of-islands"],
            relatedQaSlugs: [
              "13005-khi-nao-dung-bfs-khi-nao-dfs",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Binary Tree Level Order Traversal",
              url: "https://www.youtube.com/watch?v=6ZnyEApgFYg",
              type: "video",
              lang: "en",
              note: "phút 0-10",
            },
            {
              label: "LeetCode — Binary Tree Level Order Traversal #102",
              url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — BFS/DFS trên cây",
              url: "https://visualgo.net/en/bst",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "climbing-stairs",
          title: { vi: "Leo Cầu Thang", en: "Climbing Stairs" },
          pattern: "dp-1d",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["fpt"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Bạn đang leo một cầu thang c\xf3 \`n\` bậc. Mỗi lần bạn c\xf3 thể bước 1 hoặc 2 bậc. C\xf3 bao nhi\xeau c\xe1ch kh\xe1c nhau để bạn leo l\xean đến bậc thứ \`n\`?

V\xed dụ:
\`\`\`ts
n = 2
output = 2  // [1+1] hoặc [2]

n = 3
output = 3  // [1+1+1], [1+2], [2+1]
\`\`\`

Quan s\xe1t: số c\xe1ch leo l\xean bậc \`n\` = số c\xe1ch leo l\xean bậc \`n-1\` (rồi bước 1) + số c\xe1ch leo l\xean bậc \`n-2\` (rồi bước 2). Đ\xe2y ch\xednh l\xe0 quan hệ truy hồi Fibonacci — b\xe0i nhập m\xf4n của Quy hoạch động 1 chiều (DP-1D).`,
            bruteForce: {
              code: `function climbStairs(n: number): number {
  // Đệ quy thuần — mỗi bước gọi 2 nh\xe1nh con
  if (n <= 1) return 1
  return climbStairs(n - 1) + climbStairs(n - 2)
}`,
              bigO: "O(2ⁿ) time, O(n) space (call stack)",
              why: "Cây đệ quy có 2 nhánh ở mỗi node, độ sâu n → O(2ⁿ) phép tính. Nhiều bài toán con được tính lại nhiều lần — đây là lý do cần Quy hoạch động.",
            },
            optimal: {
              code: `function climbStairs(n: number): number {
  if (n <= 1) return 1
  const dp = new Array<number>(n + 1)
  dp[0] = 1  // 1 c\xe1ch để đứng tại bậc 0 (kh\xf4ng leo)
  dp[1] = 1  // 1 c\xe1ch để leo l\xean bậc 1
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2]  // quan hệ truy hồi
  }
  return dp[n]
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                "Lưu kết quả từng bậc vào mảng `dp` để không tính lại. Mỗi `dp[i]` chỉ cần 2 giá trị trước — có thể tối ưu thêm xuống O(1) space bằng 2 biến thay vì cả mảng.",
            },
            walkthrough: [
              {
                description: "n=5. Khởi tạo dp[0]=1, dp[1]=1.",
                codeLineHighlight: 4,
                state: { dp: [1, 1, "?", "?", "?", "?"] },
              },
              {
                description: "i=2: dp[2] = dp[1]+dp[0] = 1+1 = 2.",
                codeLineHighlight: 7,
                state: { i: 2, dp: [1, 1, 2, "?", "?", "?"] },
              },
              {
                description: "i=3: dp[3] = dp[2]+dp[1] = 2+1 = 3.",
                codeLineHighlight: 7,
                state: { i: 3, dp: [1, 1, 2, 3, "?", "?"] },
              },
              {
                description: "i=4: dp[4] = dp[3]+dp[2] = 3+2 = 5.",
                codeLineHighlight: 7,
                state: { i: 4, dp: [1, 1, 2, 3, 5, "?"] },
              },
              {
                description:
                  "i=5: dp[5] = dp[4]+dp[3] = 5+3 = 8. Kết quả: dp[5]=8.",
                codeLineHighlight: 7,
                state: { i: 5, dp: [1, 1, 2, 3, 5, 8], result: 8 },
              },
            ],
            edgeCases: [
              "n=0 — đứng ngay ở đích, 1 cách (không leo).",
              "n=1 — 1 cách duy nhất: bước 1 bậc.",
              "n lớn (ví dụ n=45) — kết quả là số Fibonacci thứ 46 (1.836.311.903), vẫn nằm trong safe integer của JavaScript (~2⁵³).",
              "Tối ưu space: thay dp[] bằng 2 biến `prev` và `curr`, tiết kiệm O(n) space xuống O(1).",
            ],
            vnNote:
              'Biến thể hay gặp: "Bước được k bậc thay vì 2?" — quan hệ truy hồi mở rộng thành dp[i] = dp[i-1]+dp[i-2]+...+dp[i-k], vẫn là DP-1D nhưng cần vòng lặp con.',
            relatedProblems: [
              "house-robber",
              "longest-increasing-subsequence",
              "word-break",
            ],
            relatedQaSlugs: [
              "13007-quy-hoach-dong-1-chieu-khi-nao-dung-va-sao-biet-duoc",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Climbing Stairs",
              url: "https://www.youtube.com/watch?v=Y0lT9Fck7qI",
              type: "video",
              lang: "en",
              note: "phút 0-8",
            },
            {
              label: "LeetCode — Climbing Stairs",
              url: "https://leetcode.com/problems/climbing-stairs/",
              type: "docs",
              lang: "en",
            },
            {
              label: "GeeksforGeeks — Climbing Stairs (Fibonacci variant)",
              url: "https://www.geeksforgeeks.org/count-ways-reach-nth-stair/",
              type: "article",
              lang: "en",
            },
          ],
        },
        {
          slug: "clone-graph",
          title: { vi: "Sao Chép Đồ Thị", en: "Clone Graph" },
          pattern: "dfs",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["tiki"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho một n\xfat trong đồ thị v\xf4 hướng li\xean th\xf4ng. Mỗi n\xfat chứa gi\xe1 trị \`val\` (số nguy\xean) v\xe0 danh s\xe1ch l\xe1ng giềng \`neighbors\`. Tạo ra một bản sao s\xe2u (deep copy) của to\xe0n bộ đồ thị.

\`\`\`ts
class Node {
  val: number
  neighbors: Node[]
  constructor(val: number, neighbors: Node[] = []) {
    this.val = val
    this.neighbors = neighbors
  }
}

// Đồ thị: 1 -- 2
//          |    |
//          4 -- 3
// Input: node = Node(1)
// Output: bản sao Node(1') với 1'→2'→3'→4'→1' (cấu tr\xfac giống hệt, object kh\xe1c nhau)
\`\`\`

Th\xe1ch thức: đồ thị c\xf3 thể c\xf3 chu tr\xecnh — cần Hash Map để tr\xe1nh copy v\xf4 hạn.`,
            bruteForce: {
              code: `// BFS thủ c\xf4ng kh\xf4ng d\xf9ng Hash Map — sẽ bị v\xf2ng lặp v\xf4 hạn với chu tr\xecnh
// Đ\xe2y l\xe0 c\xe1ch SAI để minh họa vấn đề:
function cloneGraphNaive(node: Node | null): Node | null {
  if (!node) return null
  const newNode = new Node(node.val)
  // Nếu copy trực tiếp neighbors, sẽ copy lại node đ\xe3 copy → v\xf4 hạn
  for (const neighbor of node.neighbors) {
    newNode.neighbors.push(cloneGraphNaive(neighbor)!) // ❌ v\xf2ng lặp v\xf4 hạn!
  }
  return newNode
}`,
              bigO: "Không kết thúc với đồ thị có chu trình",
              why: "Thiếu cơ chế theo dõi node đã sao chép. Hash Map (old → new) là chìa khóa để phá chu trình.",
            },
            optimal: {
              code: `function cloneGraph(node: Node | null): Node | null {
  if (!node) return null

  // Hash Map: node gốc → node đ\xe3 clone
  const cloned = new Map<Node, Node>()

  function dfs(curr: Node): Node {
    if (cloned.has(curr)) return cloned.get(curr)!

    const copy = new Node(curr.val)
    cloned.set(curr, copy)  // lưu trước khi đệ quy để xử l\xfd chu tr\xecnh

    for (const neighbor of curr.neighbors) {
      copy.neighbors.push(dfs(neighbor))
    }
    return copy
  }

  return dfs(node)
}`,
              bigO: "O(V + E) time, O(V) space — V nút, E cạnh",
              insight:
                "Hash Map ánh xạ node gốc → node clone là chìa khóa. Trước khi đệ quy vào láng giềng, ta lưu bản copy vào map ngay — khi gặp chu trình (node đã trong map), trả về bản copy sẵn có thay vì tạo mới. DFS tự nhiên duyệt toàn bộ đồ thị liên thông. Giải pháp tối ưu không thể tốt hơn O(V+E) vì phải copy mọi nút và cạnh.",
            },
            walkthrough: [
              {
                description:
                  "dfs(Node1): chưa trong map. Tạo Copy1, lưu cloned={Node1→Copy1}.",
                codeLineHighlight: 7,
                state: { current: "Node1", cloned: { Node1: "Copy1" } },
              },
              {
                description:
                  "Node1.neighbors=[Node2,Node4]. Gọi dfs(Node2): tạo Copy2, lưu cloned={Node1→Copy1, Node2→Copy2}.",
                codeLineHighlight: 11,
                state: {
                  current: "Node2",
                  cloned: { Node1: "Copy1", Node2: "Copy2" },
                },
              },
              {
                description:
                  "Node2.neighbors=[Node1,Node3]. Gọi dfs(Node1): đã trong map → trả về Copy1 ngay. Gọi dfs(Node3): tạo Copy3.",
                codeLineHighlight: 5,
                state: { current: "Node1 (cached)", returned: "Copy1" },
              },
              {
                description:
                  "Tiếp tục DFS: Copy3.neighbors=[Copy2,Copy4], Copy4.neighbors=[Copy1,Copy3]. Toàn bộ đồ thị được copy.",
                codeLineHighlight: 12,
                state: {
                  cloned: {
                    Node1: "Copy1",
                    Node2: "Copy2",
                    Node3: "Copy3",
                    Node4: "Copy4",
                  },
                },
              },
            ],
            edgeCases: [
              "node = null → trả về null ngay lập tức.",
              "Đồ thị 1 nút không có láng giềng → dfs trả về new Node(val) với neighbors rỗng.",
              "Đồ thị có tự-vòng (node là láng giềng của chính nó) — map đã có node trước khi đệ quy → trả về bản copy đúng.",
              "Đồ thị không liên thông — đề đảm bảo liên thông, nhưng nếu không thì DFS chỉ clone thành phần chứa node đầu vào.",
            ],
            vnNote:
              'Bài này là version đồ thị của "deep copy object có tham chiếu vòng". Pattern Hash Map (old→new) + DFS áp dụng được cho mọi cấu trúc có chu trình: linked list có cycle, cây có back-edge, v.v.',
            relatedProblems: ["number-of-islands", "course-schedule"],
            relatedQaSlugs: [
              "13005-khi-nao-dung-bfs-khi-nao-dfs",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Clone Graph (DFS + HashMap)",
              url: "https://www.youtube.com/watch?v=mQeF6bN8hMk",
              type: "video",
              lang: "en",
              note: "phút 0-12",
            },
            {
              label: "LeetCode — Clone Graph #133",
              url: "https://leetcode.com/problems/clone-graph/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — DFS trên đồ thị",
              url: "https://visualgo.net/en/dfsbfs",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "combination-sum",
          title: { vi: "Tổ Hợp Đạt Tổng Mục Tiêu", en: "Combination Sum" },
          pattern: "backtracking",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng", "shopee-vn"],
          estimatedMinutes: 30,
          premium: !0,
          sections: {
            intro: `Cho mảng số nguy\xean dương ph\xe2n biệt \`candidates\` v\xe0 số nguy\xean \`target\`. T\xecm tất cả tổ hợp (kh\xf4ng tr\xf9ng nhau) m\xe0 tổng bằng \`target\`. Mỗi số trong \`candidates\` c\xf3 thể d\xf9ng nhiều lần (kh\xf4ng giới hạn số lần).

V\xed dụ:
\`\`\`ts
candidates = [2, 3, 6, 7], target = 7
output = [[2,2,3], [7]]

candidates = [2, 3, 5], target = 8
output = [[2,2,2,2], [2,3,3], [3,5]]
\`\`\`

Điểm mấu chốt: v\xec mỗi số d\xf9ng được nhiều lần, khi đệ quy kh\xf4ng tăng \`start\` (ở lại index hiện tại). Khi nhảy sang số tiếp theo mới tăng \`start\` — tr\xe1nh sinh tổ hợp tr\xf9ng theo thứ tự kh\xe1c.`,
            bruteForce: {
              code: `// Backtracking kh\xf4ng tỉa (pruning) — thử mọi khả năng
// Thực chất backtracking Đ\xc3 l\xe0 tối ưu cho b\xe0i n\xe0y;
// "brute force" l\xe0 thiếu điều kiện dừng sớm (early termination):
function combinationSumNoPrune(
  candidates: number[],
  target: number
): number[][] {
  const result: number[][] = []

  function backtrack(start: number, current: number[], remaining: number) {
    if (remaining === 0) {
      result.push([...current])
      return
    }
    if (remaining < 0) return  // vẫn c\xf3 điều kiện dừng nhưng kh\xf4ng sort trước

    for (let i = start; i < candidates.length; i++) {
      current.push(candidates[i])
      backtrack(i, current, remaining - candidates[i])
      current.pop()
    }
  }

  backtrack(0, [], target)
  return result
}`,
              bigO: "O(n^(T/M)) time — n số trong candidates, T là target, M là giá trị nhỏ nhất",
              why: "Không sort candidates → không thể tỉa sớm khi candidates[i] > remaining. Sort + break khi vượt target giảm đáng kể số nhánh thừa.",
            },
            optimal: {
              code: `function combinationSum(candidates: number[], target: number): number[][] {
  const result: number[][] = []
  candidates.sort((a, b) => a - b)  // sort để tỉa sớm

  function backtrack(start: number, current: number[], remaining: number) {
    if (remaining === 0) {
      result.push([...current])
      return
    }

    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) break  // sort → mọi phần tử sau cũng > remaining

      current.push(candidates[i])
      backtrack(i, current, remaining - candidates[i])  // i kh\xf4ng tăng → d\xf9ng lại số hiện tại
      current.pop()  // quay lui
    }
  }

  backtrack(0, [], target)
  return result
}`,
              bigO: "O(n^(T/M)) time — pruning giảm đáng kể số nhánh thực tế",
              insight:
                "Hai điểm then chốt phân biệt bài này: (1) `backtrack(i, ...)` thay vì `backtrack(i+1, ...)` — cho phép dùng lại candidates[i] nhiều lần; (2) `break` khi candidates[i]>remaining sau khi sort — tỉa toàn bộ nhánh còn lại. Quay lui (backtrack) sau mỗi lựa chọn đảm bảo mọi nhánh đều được thử mà không tạo tổ hợp trùng.",
            },
            walkthrough: [
              {
                description:
                  "candidates=[2,3,6,7] (đã sort), target=7. backtrack(0,[],7).",
                codeLineHighlight: 4,
                state: { start: 0, current: [], remaining: 7 },
              },
              {
                description:
                  "i=0 (candidates[0]=2): push 2. backtrack(0,[2],5). i=0: push 2. backtrack(0,[2,2],3). i=0: push 2. backtrack(0,[2,2,2],1). i=0: 2>1→break.",
                codeLineHighlight: 11,
                state: { current: [2, 2, 2], remaining: 1, action: "break" },
              },
              {
                description:
                  "pop. i=1: candidates[1]=3>1→break. Quay lui về [2,2], remaining=3. i=1: push 3. backtrack(1,[2,2,3],0) → remaining=0 → push [2,2,3].",
                codeLineHighlight: 6,
                state: { result: [[2, 2, 3]], current: [2, 2] },
              },
              {
                description:
                  "Quay lui về [2], remaining=5. i=1: push 3. backtrack(1,[2,3],2). 3>2→break. Quay lui. i=2: 6>5→break. Quay lui về [].",
                codeLineHighlight: 11,
                state: { current: [], remaining: 7 },
              },
              {
                description:
                  "i=3 (candidates[3]=7): push 7. backtrack(3,[7],0) → push [7]. result=[[2,2,3],[7]]. Trả về.",
                codeLineHighlight: 6,
                state: { output: [[2, 2, 3], [7]] },
              },
            ],
            edgeCases: [
              "candidates=[1], target=1000: đệ quy sâu 1000 lớp, có thể stack overflow — cần loop thay vì đệ quy nếu target lớn.",
              "Không có tổ hợp hợp lệ: ví dụ candidates=[5], target=3 → trả về [].",
              "target nhỏ nhất trong candidates: trả về [[target]] nếu target có trong candidates.",
              "candidates chứa số lớn hơn target: chúng bị tỉa ngay lần đầu tiên (break).",
            ],
            vnNote:
              'Biến thể hay gặp: "Combination Sum II" (mỗi số chỉ dùng 1 lần, candidates có thể trùng) — cần sort + skip khi candidates[i]===candidates[i-1] và i>start. Nắm vững 3 biến thể: subsets (no reuse, no dup), combination-sum (reuse, no dup), combination-sum-ii (no reuse, dup input).',
            relatedProblems: ["subsets", "permutations", "word-break"],
            relatedQaSlugs: [
              "13008-backtracking-khi-nao-dung-va-sao-phan-biet-voi-dp",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Combination Sum (Backtracking)",
              url: "https://www.youtube.com/watch?v=GBKI9VSKdGg",
              type: "video",
              lang: "en",
              note: "phút 0-14",
            },
            {
              label: "LeetCode — Combination Sum #39",
              url: "https://leetcode.com/problems/combination-sum/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Recursion visualization",
              url: "https://visualgo.net/en/recursion",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "container-with-most-water",
          title: {
            vi: "Bể Chứa Nước Nhiều Nhất",
            en: "Container With Most Water",
          },
          pattern: "two-pointer",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["tiki"],
          estimatedMinutes: 20,
          premium: !0,
          sections: {
            intro: `Cho mảng \`height\` gồm n số nguy\xean dương. Mỗi phần tử \`height[i]\` l\xe0 chiều cao của đường thẳng đứng tại vị tr\xed i. T\xecm hai đường thẳng tạo th\xe0nh bể chứa nhiều nước nhất c\xf9ng trục x.

V\xed dụ:
\`\`\`ts
height = [1, 8, 6, 2, 5, 4, 8, 3, 7]
output = 49
// Đường i=1 (cao 8) v\xe0 j=8 (cao 7): diện t\xedch = min(8,7) \xd7 (8-1) = 7 \xd7 7 = 49

height = [1, 1]
output = 1  // min(1,1) \xd7 (1-0) = 1
\`\`\`

Lượng nước chứa được = \`min(height[left], height[right]) \xd7 (right - left)\`. Kh\xf4ng nghi\xeang bể — chỉ t\xednh phần nằm ngang.`,
            bruteForce: {
              code: `function maxArea(height: number[]): number {
  let max = 0
  for (let i = 0; i < height.length; i++) {
    for (let j = i + 1; j < height.length; j++) {
      const water = Math.min(height[i], height[j]) * (j - i)
      max = Math.max(max, water)
    }
  }
  return max
}`,
              bigO: "O(n²) time, O(1) space",
              why: "Kiểm tra mọi cặp (i, j). Với n=10⁵ → 5·10⁹ cặp — quá chậm. Mẹo tối ưu: khi hai con trỏ tiến vào giữa, chiều rộng chỉ giảm dần → muốn diện tích lớn hơn buộc phải tăng chiều cao, mà chiều cao bị giới hạn bởi cột thấp hơn. Nhờ đó chỉ cần dịch cột thấp hơn vào trong và bỏ qua hàng loạt cặp vô ích → O(n).",
            },
            optimal: {
              code: `function maxArea(height: number[]): number {
  let left = 0
  let right = height.length - 1
  let max = 0

  while (left < right) {
    const water = Math.min(height[left], height[right]) * (right - left)
    max = Math.max(max, water)

    // Di chuyển con trỏ thấp hơn v\xe0o trong
    if (height[left] <= height[right]) {
      left++
    } else {
      right--
    }
  }
  return max
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Hai con trỏ (Two-Pointer) ngược chiều. Mấu chốt: nếu giữ nguyên con trỏ thấp và di chuyển con cao hơn vào trong, chiều rộng giảm mà chiều cao không tăng → diện tích chắc chắn giảm. Vậy nên luôn di chuyển con thấp hơn — đây là lý luận tối ưu cho phép bỏ qua các cặp không cần xét.",
            },
            walkthrough: [
              {
                description:
                  "height=[1,8,6,2,5,4,8,3,7]. left=0(h=1), right=8(h=7). water=min(1,7)×8=8. max=8. height[left]=1 ≤ height[right]=7 → left++.",
                codeLineHighlight: 5,
                state: { left: 0, right: 8, water: 8, max: 8 },
              },
              {
                description:
                  "left=1(h=8), right=8(h=7). water=min(8,7)×7=49. max=49. height[right]=7 < height[left]=8 → right--.",
                codeLineHighlight: 5,
                state: { left: 1, right: 8, water: 49, max: 49 },
              },
              {
                description:
                  "left=1(h=8), right=7(h=3). water=min(8,3)×6=18. max=49. height[right]=3 < height[left]=8 → right--.",
                codeLineHighlight: 12,
                state: { left: 1, right: 7, water: 18, max: 49 },
              },
              {
                description:
                  "Các bước tiếp: right giảm dần, left tăng dần. Diện tích không vượt 49. left=right → dừng.",
                codeLineHighlight: 14,
                state: { max: 49 },
              },
              {
                description: "Trả về 49.",
                codeLineHighlight: 15,
                state: { output: 49 },
              },
            ],
            edgeCases: [
              "Mảng 2 phần tử: chỉ 1 cặp hợp lệ, trả về ngay.",
              "Tất cả phần tử bằng nhau: diện tích tối đa = height[0] × (n-1), left và right gặp nhau theo từng bước.",
              "Mảng tăng dần: con trỏ trái luôn thấp hơn → luôn dịch left, left chạy tới right trong n−1 bước.",
              "Mảng giảm dần: ngược lại, luôn dịch right về phía left.",
              "Các đường rất cao ở hai đầu, rất thấp ở giữa: thuật toán vẫn đúng vì min() lấy chiều cao thấp hơn.",
            ],
            vnNote:
              'Câu hỏi hay đi kèm: "tại sao di chuyển con trỏ thấp hơn lại đúng?" — cần giải thích bằng lý luận loại trừ (elimination argument), không chỉ code được là đủ.',
            relatedProblems: ["three-sum", "two-sum-sorted"],
            relatedQaSlugs: [
              "13003-khi-nao-dung-two-pointer-thay-vi-hash-map-cho-bai-tim-cap",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Container With Most Water",
              url: "https://www.youtube.com/watch?v=UuiTKBwPgAo",
              type: "video",
              lang: "en",
              note: "phút 0-10",
            },
            {
              label: "LeetCode — Container With Most Water #11",
              url: "https://leetcode.com/problems/container-with-most-water/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Two Pointer visualization",
              url: "https://visualgo.net/en/sorting",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "contains-duplicate",
          title: { vi: "Phát Hiện Phần Tử Trùng", en: "Contains Duplicate" },
          pattern: "hash-map",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["vng"],
          estimatedMinutes: 10,
          premium: !1,
          sections: {
            intro: `Cho bạn một mảng số nguy\xean \`nums\`. Trả về \`true\` nếu c\xf3 bất kỳ phần tử n\xe0o xuất hiện \xedt nhất 2 lần. Trả về \`false\` nếu tất cả phần tử đều kh\xe1c nhau.

V\xed dụ:
\`\`\`ts
nums = [1, 2, 3, 1]
output = true  // v\xec 1 xuất hiện 2 lần

nums = [1, 2, 3, 4]
output = false  // tất cả phần tử đều kh\xe1c nhau
\`\`\`

B\xe0i n\xe0y l\xe0 kiểm tra cơ bản về khả năng d\xf9ng Hash Map để theo d\xf5i phần tử đ\xe3 thấy.`,
            bruteForce: {
              code: `function containsDuplicate(nums: number[]): boolean {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) return true
    }
  }
  return false
}`,
              bigO: "O(n²) time, O(1) space",
              why: "Mỗi phần tử được so sánh với tất cả phần tử còn lại. Cách này dùng ít bộ nhớ nhưng rất chậm khi n lớn.",
            },
            optimal: {
              code: `function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>()
  for (const num of nums) {
    if (seen.has(num)) return true
    seen.add(num)
  }
  return false
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                "Dùng Set thay Hash Map vì chỉ cần biết phần tử đã xuất hiện chưa, không cần lưu chỉ số. Đây là cách tối ưu nhất: mỗi bước insert và lookup đều O(1) amortized. Gặp phần tử đã có trong Set → dừng ngay, không duyệt hết mảng.",
            },
            walkthrough: [
              {
                description: "num=1. seen rỗng, chưa có 1 → thêm 1 vào seen.",
                codeLineHighlight: 3,
                state: { num: 1, seen: [1] },
              },
              {
                description: "num=2. seen={1}, chưa có 2 → thêm 2.",
                codeLineHighlight: 3,
                state: { num: 2, seen: [1, 2] },
              },
              {
                description: "num=3. seen={1,2}, chưa có 3 → thêm 3.",
                codeLineHighlight: 3,
                state: { num: 3, seen: [1, 2, 3] },
              },
              {
                description: "num=1. seen={1,2,3}, đã có 1 → return true ngay.",
                codeLineHighlight: 4,
                state: { num: 1, seen: [1, 2, 3], found: !0 },
              },
            ],
            edgeCases: [
              "Mảng rỗng — không có phần tử nào, return false.",
              "Mảng 1 phần tử — không thể có trùng, return false.",
              "Tất cả phần tử giống nhau [5, 5, 5] — phát hiện ngay ở phần tử thứ 2.",
              "Số âm và số 0 — Set xử lý đúng với mọi số nguyên, kể cả âm.",
            ],
            vnNote:
              'Biến thể hay gặp: "làm sao nếu không được dùng bộ nhớ phụ trợ?" — sắp xếp mảng O(n log n) rồi kiểm tra phần tử kề nhau.',
            relatedProblems: ["valid-anagram", "two-sum", "group-anagrams"],
            relatedQaSlugs: [
              "13001-khi-nao-nen-dung-hash-map-thay-vi-duyet-mang",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Contains Duplicate",
              url: "https://www.youtube.com/watch?v=3OamzN90kPg",
              type: "video",
              lang: "en",
              note: "phút 0-5",
            },
            {
              label: "LeetCode — Contains Duplicate",
              url: "https://leetcode.com/problems/contains-duplicate/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "course-schedule",
          title: { vi: "Lịch Học Môn", en: "Course Schedule" },
          pattern: "dfs",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng", "shopee-vn"],
          estimatedMinutes: 30,
          premium: !0,
          sections: {
            intro: `C\xf3 \`numCourses\` m\xf4n học (đ\xe1nh số 0 đến numCourses-1). Mảng \`prerequisites\` gồm c\xe1c cặp \`[a, b]\` nghĩa l\xe0 phải học \`b\` trước \`a\`. Hỏi c\xf3 thể ho\xe0n th\xe0nh tất cả m\xf4n kh\xf4ng?

V\xed dụ:
\`\`\`ts
numCourses = 2, prerequisites = [[1,0]]
output = true  // học 0 trước rồi học 1

numCourses = 2, prerequisites = [[1,0],[0,1]]
output = false  // 0 cần 1, 1 cần 0 — chu tr\xecnh!
\`\`\`

B\xe0i to\xe1n r\xfat gọn th\xe0nh: đồ thị c\xf3 hướng \`prerequisites\` c\xf3 chu tr\xecnh kh\xf4ng? Nếu c\xf3 chu tr\xecnh → kh\xf4ng thể ho\xe0n th\xe0nh. Nếu kh\xf4ng → c\xf3 thứ tự topo hợp lệ.`,
            bruteForce: {
              code: `// Kahn's BFS (Topological Sort) — trực quan hơn với in-degree
function canFinishBFS(numCourses: number, prerequisites: number[][]): boolean {
  const inDegree = new Array(numCourses).fill(0)
  const adj: number[][] = Array.from({ length: numCourses }, () => [])

  for (const [a, b] of prerequisites) {
    adj[b].push(a)
    inDegree[a]++
  }

  const queue: number[] = []
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i)
  }

  let processed = 0
  while (queue.length > 0) {
    const node = queue.shift()!
    processed++
    for (const next of adj[node]) {
      inDegree[next]--
      if (inDegree[next] === 0) queue.push(next)
    }
  }
  return processed === numCourses
}`,
              bigO: "O(V + E) time, O(V + E) space",
              why: "Kahn's BFS dùng in-degree để phát hiện chu trình: nếu sau khi xử lý hết các nút in-degree=0 mà vẫn còn nút chưa xử lý → có chu trình. Đây là cách brute force có thể chấp nhận, nhưng DFS với trạng thái 3 màu thường được hỏi hơn. Lưu ý mảng in-degree được khởi tạo bằng 0 cho mọi nút.",
            },
            optimal: {
              code: `function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const adj: number[][] = Array.from({ length: numCourses }, () => [])
  for (const [a, b] of prerequisites) {
    adj[b].push(a)  // b → a: phải học b trước a
  }

  // 0 = chưa thăm, 1 = đang thăm (trong stack), 2 = đ\xe3 xong
  const state = new Array(numCourses).fill(0)

  function dfs(node: number): boolean {
    if (state[node] === 1) return false  // ph\xe1t hiện chu tr\xecnh
    if (state[node] === 2) return true   // đ\xe3 xử l\xfd, an to\xe0n

    state[node] = 1  // đ\xe1nh dấu đang thăm
    for (const next of adj[node]) {
      if (!dfs(next)) return false
    }
    state[node] = 2  // đ\xe1nh dấu xong
    return true
  }

  for (let i = 0; i < numCourses; i++) {
    if (!dfs(i)) return false
  }
  return true
}`,
              bigO: "O(V + E) time, O(V + E) space",
              insight:
                "DFS với 3 trạng thái (chưa thăm / đang thăm / đã xong) phát hiện chu trình chính xác: nếu DFS gặp nút đang trong call stack hiện tại (state=1) → có chu trình → không thể hoàn thành. State=2 tránh xử lý lại nút đã an toàn. Đây là chuẩn phát hiện chu trình đồ thị có hướng — tối ưu và thường được hỏi trong phỏng vấn.",
            },
            walkthrough: [
              {
                description:
                  "numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]. Xây adj: 0→[1,2], 1→[3], 2→[3], 3→[].",
                codeLineHighlight: 2,
                state: {
                  adj: { 0: [1, 2], 1: [3], 2: [3], 3: [] },
                  state: [0, 0, 0, 0],
                },
              },
              {
                description:
                  "dfs(0): state[0]=1. Gọi dfs(1): state[1]=1. Gọi dfs(3): state[3]=1. adj[3]=[] → state[3]=2, return true.",
                codeLineHighlight: 14,
                state: { call: "dfs(3)", state: [1, 1, 0, 2] },
              },
              {
                description:
                  "Quay lại dfs(1): state[1]=2. Quay lại dfs(0): gọi dfs(2). dfs(2)→dfs(3): state[3]=2 → return true ngay. state[2]=2.",
                codeLineHighlight: 10,
                state: { call: "dfs(2)", state: [1, 2, 2, 2] },
              },
              {
                description:
                  "dfs(0): state[0]=2. Vòng for i=1,2,3: state đã = 2 → return true ngay. Kết quả: true — không có chu trình.",
                codeLineHighlight: 19,
                state: { output: !0, state: [2, 2, 2, 2] },
              },
            ],
            edgeCases: [
              "prerequisites rỗng → không có ràng buộc, luôn trả về true.",
              "numCourses=1, prerequisites=[] → true.",
              "Chu trình tự thân: [[0,0]] → dfs(0): state[0]=1, gặp lại state[0]=1 → return false.",
              "Đồ thị không liên thông — vòng for ngoài cùng đảm bảo mọi component đều được kiểm tra.",
              "Chu trình dài: 0→1→2→3→0 — DFS phát hiện khi quay lại nút có state=1.",
            ],
            vnNote:
              'Biến thể hay gặp: "Course Schedule II" — trả về thứ tự topo hợp lệ thay vì chỉ boolean. Cách làm: thêm node vào result sau khi state[node]=2 (post-order). Pattern 3 màu cũng xuất hiện trong "Detect Cycle in Directed Graph" — bài backend kinh điển về dependency resolution và deadlock detection.',
            relatedProblems: ["clone-graph", "number-of-connected-components"],
            relatedQaSlugs: [
              "13005-khi-nao-dung-bfs-khi-nao-dfs",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Course Schedule (DFS Cycle Detection)",
              url: "https://www.youtube.com/watch?v=EgI5nU9etnU",
              type: "video",
              lang: "en",
              note: "phút 0-15",
            },
            {
              label: "LeetCode — Course Schedule #207",
              url: "https://leetcode.com/problems/course-schedule/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Topological Sort",
              url: "https://visualgo.net/en/dfsbfs",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "daily-temperatures",
          title: { vi: "Số Ngày Chờ Ấm Lên", en: "Daily Temperatures" },
          pattern: "stack",
          tracks: [],
          difficulty: "medium",
          companies: ["shopee-vn"],
          estimatedMinutes: 20,
          premium: !1,
          sections: {
            intro: `Cho mảng \`temps\` nhiệt độ từng ng\xe0y. Với mỗi ng\xe0y, trả về số ng\xe0y phải chờ tới khi gặp ng\xe0y ấm hơn. Nếu kh\xf4ng c\xf3 ng\xe0y n\xe0o ấm hơn về sau, ghi 0.

V\xed dụ:
\`\`\`ts
temps  = [73, 74, 75, 71, 69, 72, 76, 73]
output = [ 1,  1,  4,  2,  1,  1,  0,  0]
// ng\xe0y 0 (73\xb0) chờ 1 ng\xe0y l\xe0 gặp 74\xb0; ng\xe0y 2 (75\xb0) chờ tới ng\xe0y 6 (76\xb0) = 4 ng\xe0y
\`\`\``,
            bruteForce: {
              code: `function dailyTemperatures(temps: number[]): number[] {
  const res = new Array(temps.length).fill(0)
  for (let i = 0; i < temps.length; i++) {
    for (let j = i + 1; j < temps.length; j++) {
      if (temps[j] > temps[i]) { res[i] = j - i; break }
    }
  }
  return res
}`,
              bigO: "O(n²) time, O(1) space",
              why: "Mỗi ngày quét toàn bộ ngày phía sau để tìm ngày ấm hơn. Với mảng giảm dần (mỗi ngày phải quét tới cuối), số phép so sánh xấp xỉ n²/2 — chậm khi n lớn.",
            },
            optimal: {
              code: `function dailyTemperatures(temps: number[]): number[] {
  const res = new Array(temps.length).fill(0)
  const stack: number[] = []  // chỉ số, nhiệt độ giảm dần từ đ\xe1y l\xean đỉnh
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop()!
      res[prev] = i - prev
    }
    stack.push(i)
  }
  return res
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                'Stack đơn điệu (monotonic stack) giữ các chỉ số ngày *chưa* tìm được ngày ấm hơn, nhiệt độ giảm dần. Mỗi ngày mới ấm hơn sẽ "giải quyết" hết các ngày tồn ở đỉnh stack. Mỗi chỉ số được đẩy vào và lấy ra đúng 1 lần → tổng cộng O(n).',
            },
            walkthrough: [
              {
                description:
                  "Hình dung temps = [73, 74, 72, 76]. i=0 (73°): stack rỗng nên không giải quyết được gì, đẩy chỉ số 0 vào. stack giữ chỉ số [0].",
                codeLineHighlight: 8,
                state: { i: 0, temp: 73, stack: [0], res: [0, 0, 0, 0] },
              },
              {
                description:
                  "i=1 (74°): 74 > temps[đỉnh=0]=73 → lấy 0 ra, res[0] = 1−0 = 1. Stack rỗng, đẩy 1 vào.",
                codeLineHighlight: 6,
                state: {
                  i: 1,
                  temp: 74,
                  popped: 0,
                  stack: [1],
                  res: [1, 0, 0, 0],
                },
              },
              {
                description:
                  "i=2 (72°): 72 > temps[đỉnh=1]=74? Không. Chưa giải quyết ai, đẩy 2 vào. stack = [1, 2].",
                codeLineHighlight: 8,
                state: { i: 2, temp: 72, stack: [1, 2], res: [1, 0, 0, 0] },
              },
              {
                description:
                  "i=3 (76°): 76 > 72 → res[2]=3−2=1; 76 > 74 → res[1]=3−1=2. Đẩy 3 vào. Hết mảng, các chỉ số còn trong stack giữ giá trị 0. Kết quả [1, 2, 1, 0].",
                codeLineHighlight: 7,
                state: {
                  i: 3,
                  temp: 76,
                  popped: [2, 1],
                  stack: [3],
                  res: [1, 2, 1, 0],
                },
              },
            ],
            edgeCases: [
              "Mảng giảm dần hẳn ([76, 75, 74]) — không ngày nào ấm hơn về sau, mọi phần tử = 0; stack chỉ chồng lên, không pop.",
              "Hai ngày bằng nhau (temps[j] === temps[i]) — KHÔNG tính là ấm hơn, dùng dấu `>` chứ không phải `>=`, nếu không sẽ trả sai.",
              "Mảng tăng dần ([70, 71, 72]) — mỗi ngày giải quyết ngay ngày liền trước, kết quả toàn 1 trừ phần tử cuối.",
              "Mảng 1 phần tử → trả [0].",
            ],
            vnNote:
              'Đây là bài "cửa ngõ" của monotonic stack — nắm được nó thì các biến thể như Next Greater Element, Largest Rectangle in Histogram đều cùng một khung tư duy: giữ stack đơn điệu, phần tử mới "thanh toán" các phần tử ở đỉnh.',
            relatedProblems: [
              "valid-parentheses",
              "min-stack",
              "evaluate-reverse-polish-notation",
            ],
            relatedQaSlugs: [],
          },
          sources: [
            {
              label: "NeetCode — Daily Temperatures (Monotonic Stack)",
              url: "https://www.youtube.com/watch?v=cTBiBSnjO3c",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode 739 — Daily Temperatures",
              url: "https://leetcode.com/problems/daily-temperatures/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VNOI Wiki — Stack (ngăn xếp)",
              url: "https://wiki.vnoi.info/algo/data-structures/Stack",
              type: "vn-blog",
              lang: "vi",
            },
          ],
        },
        {
          slug: "evaluate-reverse-polish-notation",
          title: {
            vi: "Tính Biểu Thức Hậu Tố",
            en: "Evaluate Reverse Polish Notation",
          },
          pattern: "stack",
          tracks: [],
          difficulty: "medium",
          companies: ["fpt"],
          estimatedMinutes: 18,
          premium: !1,
          sections: {
            intro: `Cho mảng \`tokens\` l\xe0 một biểu thức ở dạng hậu tố (Reverse Polish Notation): to\xe1n hạng đứng trước, to\xe1n tử đứng sau. T\xednh gi\xe1 trị biểu thức. To\xe1n tử gồm \`+\`, \`-\`, \`*\`, \`/\`; ph\xe9p chia l\xe0m tr\xf2n về 0.

V\xed dụ:
\`\`\`ts
tokens = ["2", "1", "+", "3", "*"]
// nghĩa l\xe0 (2 + 1) * 3 = 9
output = 9
\`\`\`

Hậu tố kh\xf4ng cần dấu ngoặc: thứ tự token đ\xe3 quy định thứ tự t\xednh.`,
            optimal: {
              code: `function evalRPN(tokens: string[]): number {
  const stack: number[] = []
  const ops: Record<string, (a: number, b: number) => number> = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => Math.trunc(a / b),
  }
  for (const t of tokens) {
    if (t in ops) {
      const b = stack.pop()!
      const a = stack.pop()!
      stack.push(ops[t](a, b))
    } else {
      stack.push(Number(t))
    }
  }
  return stack[0]
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                "Stack lưu các toán hạng đang chờ. Gặp số thì đẩy vào; gặp toán tử thì lấy ra 2 số gần nhất, tính, đẩy kết quả lại. Lưu ý thứ tự: số lấy ra *sau* (a) là toán hạng trái, lấy ra *trước* (b) là toán hạng phải — quan trọng với phép `-` và `/`.",
            },
            walkthrough: [
              {
                description:
                  'tokens = ["2","1","+","3","*"]. "2" là số → đẩy vào. "1" là số → đẩy vào. stack = [2, 1].',
                codeLineHighlight: 15,
                state: { token: "1", stack: [2, 1] },
              },
              {
                description:
                  '"+" là toán tử → lấy b=1 rồi a=2, tính a+b=3, đẩy 3 vào. stack = [3].',
                codeLineHighlight: 13,
                state: { token: "+", a: 2, b: 1, pushed: 3, stack: [3] },
              },
              {
                description: '"3" là số → đẩy vào. stack = [3, 3].',
                codeLineHighlight: 15,
                state: { token: "3", stack: [3, 3] },
              },
              {
                description:
                  '"*" → lấy b=3 rồi a=3, tính 3*3=9, đẩy vào. Hết token, đáp án là phần tử duy nhất còn lại: 9.',
                codeLineHighlight: 13,
                state: {
                  token: "*",
                  a: 3,
                  b: 3,
                  pushed: 9,
                  stack: [9],
                  result: 9,
                },
              },
            ],
            edgeCases: [
              "Phép chia làm tròn về 0, KHÔNG về âm vô cực: `6 / -132 = 0`, `7 / -2 = -3` (không phải -4). Dùng `Math.trunc` chứ không `Math.floor`.",
              'Số âm trong token ("-11") — phải parse bằng `Number(t)`, đừng nhầm dấu trừ của số âm với toán tử trừ (toán tử luôn là token riêng một ký tự).',
              'Thứ tự toán hạng: với "a b -" kết quả là a−b chứ không phải b−a; lấy phần tử pop sau làm vế trái.',
              'Biểu thức chỉ có 1 số ["42"] → trả về 42, vòng lặp không gặp toán tử nào.',
            ],
            vnNote:
              'Bài này cho thấy vì sao máy tính/trình biên dịch chuộng hậu tố: chỉ cần 1 stack, quét một lượt, không cần xử lý độ ưu tiên hay dấu ngoặc. Hay được hỏi nối tiếp với "chuyển trung tố sang hậu tố" (Shunting-yard).',
            relatedProblems: [
              "valid-parentheses",
              "min-stack",
              "daily-temperatures",
            ],
            relatedQaSlugs: [],
          },
          sources: [
            {
              label: "NeetCode — Evaluate Reverse Polish Notation",
              url: "https://www.youtube.com/watch?v=iu0082c4HDE",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode 150 — Evaluate Reverse Polish Notation",
              url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VNOI Wiki — Stack (ngăn xếp)",
              url: "https://wiki.vnoi.info/algo/data-structures/Stack",
              type: "vn-blog",
              lang: "vi",
            },
          ],
        },
        {
          slug: "find-min-in-rotated-sorted",
          title: {
            vi: "Tìm Giá Trị Nhỏ Nhất Trong Mảng Xoay",
            en: "Find Minimum in Rotated Sorted Array",
          },
          pattern: "binary-search",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng"],
          estimatedMinutes: 20,
          premium: !0,
          sections: {
            intro: `Cho mảng số nguy\xean ph\xe2n biệt \`nums\` đ\xe3 được sắp xếp tăng dần, sau đ\xf3 xoay tại một vị tr\xed b\xed mật. T\xecm phần tử nhỏ nhất trong mảng.

V\xed dụ:
\`\`\`ts
nums = [3, 4, 5, 1, 2]
output = 1  // mảng gốc [1,2,3,4,5] xoay 3 bước

nums = [4, 5, 6, 7, 0, 1, 2]
output = 0  // mảng gốc [0,1,2,4,5,6,7] xoay 4 bước

nums = [11, 13, 15, 17]
output = 11  // kh\xf4ng xoay (hoặc xoay đủ v\xf2ng)
\`\`\`

Thuật to\xe1n phải chạy trong O(log n) — kh\xf4ng được d\xf9ng v\xf2ng lặp tuyến t\xednh.`,
            bruteForce: {
              code: `function findMin(nums: number[]): number {
  return Math.min(...nums)  // hoặc d\xf9ng v\xf2ng lặp tuyến t\xednh
}`,
              bigO: "O(n) time, O(1) space",
              why: "Duyệt toàn bộ mảng để tìm min vi phạm ràng buộc O(log n) của đề. Cần tận dụng việc dù mảng bị xoay, luôn có một nửa còn giữ nguyên thứ tự sắp xếp để cắt nửa mỗi bước.",
            },
            optimal: {
              code: `function findMin(nums: number[]): number {
  let left = 0
  let right = nums.length - 1

  while (left < right) {
    const mid = (left + right) >>> 1

    if (nums[mid] > nums[right]) {
      // Nửa tr\xe1i đang "cao" hơn điểm xoay → min nằm b\xean phải mid
      left = mid + 1
    } else {
      // Nửa phải đ\xe3 đ\xfang thứ tự → min nằm ở mid hoặc b\xean tr\xe1i
      right = mid
    }
  }
  return nums[left]
}`,
              bigO: "O(log n) time, O(1) space",
              insight:
                "Tìm kiếm nhị phân biến thể: so sánh `nums[mid]` với `nums[right]`. Nếu mid > right, điểm gãy (phần tử nhỏ nhất) nằm bên phải → left=mid+1. Ngược lại min nằm ở mid hoặc bên trái → right=mid. Mỗi bước loại bỏ nửa mảng → tối ưu O(log n).",
            },
            walkthrough: [
              {
                description:
                  "nums=[3,4,5,1,2]. left=0, right=4. mid=2, nums[2]=5, nums[4]=2. 5>2 → min ở phải → left=3.",
                codeLineHighlight: 6,
                state: {
                  left: 0,
                  right: 4,
                  mid: 2,
                  "nums[mid]": 5,
                  "nums[right]": 2,
                },
              },
              {
                description:
                  "left=3, right=4. mid=3, nums[3]=1, nums[4]=2. 1 ≤ 2 → min ở mid hoặc trái → right=3.",
                codeLineHighlight: 9,
                state: {
                  left: 3,
                  right: 4,
                  mid: 3,
                  "nums[mid]": 1,
                  "nums[right]": 2,
                },
              },
              {
                description:
                  "left=3 === right=3 → thoát vòng lặp. Trả về nums[3]=1.",
                codeLineHighlight: 12,
                state: { left: 3, right: 3, output: 1 },
              },
            ],
            edgeCases: [
              "Mảng 1 phần tử: left=right=0 ngay từ đầu, trả về nums[0].",
              "Mảng không xoay (đã sắp xếp): nums[mid] ≤ nums[right] luôn đúng → right liên tục giảm về 0 → trả về nums[0].",
              "Xoay 1 bước [5,1,2,3,4]: min ở vị trí 1. Xoay n-1 bước [2,3,4,5,1]: min ở cuối. Thuật toán đúng trong cả hai.",
              "Mảng 2 phần tử sau xoay [2,1]: mid=0, nums[0]=2>nums[1]=1 → left=1=right → trả về 1.",
              "Số âm trong mảng: thuật toán so sánh giá trị, không phụ thuộc dấu — hoạt động bình thường.",
            ],
            vnNote:
              "Biến thể hay gặp: mảng có phần tử trùng nhau (Find Minimum in Rotated Sorted Array II — LeetCode #154). Khi nums[mid]===nums[right] không thể xác định hướng → phải giảm right-- từng bước, worst-case O(n).",
            relatedProblems: [
              "search-in-rotated-sorted",
              "binary-search-classic",
            ],
            relatedQaSlugs: [
              "13004-off-by-one-trong-binary-search-dung-left-right-hay-left-right",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Find Minimum in Rotated Sorted Array",
              url: "https://www.youtube.com/watch?v=nIVW4P8b1VA",
              type: "video",
              lang: "en",
              note: "phút 0-10",
            },
            {
              label: "LeetCode — Find Minimum in Rotated Sorted Array #153",
              url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Binary Search visualization",
              url: "https://visualgo.net/en/bst",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "gas-station",
          title: { vi: "Trạm Xăng Vòng Tròn", en: "Gas Station" },
          pattern: "greedy",
          tracks: [],
          difficulty: "medium",
          companies: ["shopee-vn"],
          estimatedMinutes: 24,
          premium: !1,
          sections: {
            intro: `C\xf3 \`n\` trạm xăng xếp th\xe0nh v\xf2ng tr\xf2n. Tại trạm \`i\` đổ được \`gas[i]\` xăng; đi từ trạm \`i\` sang trạm kế tiếp tốn \`cost[i]\` xăng. Xe khởi h\xe0nh với b\xecnh rỗng. Trả về chỉ số trạm xuất ph\xe1t để chạy hết một v\xf2ng, hoặc \`-1\` nếu kh\xf4ng thể. Đề bảo đảm đ\xe1p \xe1n (nếu c\xf3) l\xe0 duy nhất.

V\xed dụ:
\`\`\`ts
gas  = [1, 2, 3, 4, 5]
cost = [3, 4, 5, 1, 2]
output = 3   // xuất ph\xe1t từ trạm 3 th\xec chạy đủ một v\xf2ng
\`\`\``,
            bruteForce: {
              code: `function canCompleteCircuit(gas: number[], cost: number[]): number {
  const n = gas.length
  for (let start = 0; start < n; start++) {
    let tank = 0, ok = true
    for (let step = 0; step < n; step++) {
      const i = (start + step) % n
      tank += gas[i] - cost[i]
      if (tank < 0) { ok = false; break }
    }
    if (ok) return start
  }
  return -1
}`,
              bigO: "O(n²) time, O(1) space",
              why: "Thử từng trạm làm điểm xuất phát rồi mô phỏng chạy hết vòng. Đúng nhưng lặp lại rất nhiều phép tính — mỗi start chạy lại gần như cả vòng.",
            },
            optimal: {
              code: `function canCompleteCircuit(gas: number[], cost: number[]): number {
  let total = 0  // tổng ch\xeanh lệch cả v\xf2ng
  let tank = 0   // xăng t\xedch luỹ kể từ start hiện tại
  let start = 0
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i]
    total += diff
    tank += diff
    if (tank < 0) {       // kh\xf4ng tới nổi trạm i+1 từ start hiện tại
      start = i + 1
      tank = 0
    }
  }
  return total >= 0 ? start : -1
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Hai nhận xét tham lam: (1) nếu tổng `gas` < tổng `cost` thì chắc chắn vô nghiệm. (2) Nếu đi từ `start` mà tới trạm `i` bình âm, thì *mọi* trạm trong khoảng [start, i] đều không thể là điểm xuất phát — bỏ hết, thử lại từ `i+1`. Một lượt quét là đủ vì đáp án (khi tồn tại) là duy nhất.",
            },
            walkthrough: [
              {
                description:
                  "gas=[1,2,3,4,5], cost=[3,4,5,1,2]. i=0: diff = 1−3 = −2. total=−2, tank=−2 < 0 → bỏ trạm 0, dời start = 1, tank = 0.",
                codeLineHighlight: 10,
                state: { i: 0, diff: -2, total: -2, tank: 0, start: 1 },
              },
              {
                description:
                  "i=1: diff = 2−4 = −2 → tank âm, dời start = 2. i=2: diff = 3−5 = −2 → tank âm, dời start = 3. (total đang = −6.)",
                codeLineHighlight: 10,
                state: { i: 2, total: -6, tank: 0, start: 3 },
              },
              {
                description:
                  "i=3: diff = 4−1 = 3. total = −3, tank = 3 (≥ 0, không dời start). i=4: diff = 5−2 = 3. total = 0, tank = 6.",
                codeLineHighlight: 8,
                state: { i: 4, total: 0, tank: 6, start: 3 },
              },
              {
                description:
                  "Hết vòng: total = 0 ≥ 0 → có nghiệm, trả về start = 3.",
                codeLineHighlight: 14,
                state: { total: 0, start: 3, result: 3 },
              },
            ],
            edgeCases: [
              "Tổng gas < tổng cost → `total < 0` → trả −1 dù tank ở cuối có thể vừa dương.",
              "Trạm cuối làm tank âm rồi dời start = n: nhờ kiểm tra `total >= 0` cuối cùng nên vẫn trả đúng (start không bao giờ vượt thành chỉ số hợp lệ khi có nghiệm).",
              "gas = cost ở mọi trạm → total = 0, mọi điểm đều đi được; đáp án là start mặc định 0.",
              "Một trạm duy nhất với gas[0] ≥ cost[0] → trả 0; ngược lại trả −1.",
            ],
            vnNote:
              "Cái khó không nằm ở code (rất ngắn) mà ở *chứng minh* vì sao chỉ cần một lượt quét — đó chính là điều người phỏng vấn muốn nghe. Hãy giải thích rõ nhận xét (2): mọi trạm trước điểm bình âm đều bị loại, nên không cần thử lại chúng.",
            relatedProblems: [
              "jump-game",
              "best-time-to-buy-sell-stock",
              "maximum-subarray",
            ],
            relatedQaSlugs: [],
          },
          sources: [
            {
              label: "NeetCode — Gas Station (Greedy)",
              url: "https://www.youtube.com/watch?v=lJwbPZGo05A",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode 134 — Gas Station",
              url: "https://leetcode.com/problems/gas-station/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VNOI Wiki — Tham lam (Greedy)",
              url: "https://wiki.vnoi.info/algo/greedy-new",
              type: "vn-blog",
              lang: "vi",
            },
          ],
        },
        {
          slug: "group-anagrams",
          title: { vi: "Nhóm Các Anagram", en: "Group Anagrams" },
          pattern: "hash-map",
          tracks: ["foundations", "intermediate"],
          difficulty: "medium",
          companies: ["vng", "shopee-vn"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho bạn một mảng chuỗi \`strs\`. Nh\xf3m c\xe1c chuỗi l\xe0 anagram của nhau lại với nhau. Trả về danh s\xe1ch c\xe1c nh\xf3m (thứ tự trong mỗi nh\xf3m v\xe0 thứ tự giữa c\xe1c nh\xf3m kh\xf4ng quan trọng).

V\xed dụ:
\`\`\`ts
strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
output = [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
// "eat", "tea", "ate" c\xf9ng nh\xf3m v\xec đều l\xe0 anagram của "aet"
// "tan", "nat" c\xf9ng nh\xf3m v\xec đều l\xe0 anagram của "ant"
// "bat" đứng một m\xecnh
\`\`\`

B\xe0i y\xeau cầu t\xecm "chữ k\xfd" (key) chung của c\xe1c anagram. C\xf3 2 c\xe1ch tạo key: sắp xếp từ hoặc đếm tần suất k\xfd tự.`,
            bruteForce: {
              code: `function groupAnagrams(strs: string[]): string[][] {
  const groups: string[][] = []
  const visited = new Set<number>()
  for (let i = 0; i < strs.length; i++) {
    if (visited.has(i)) continue
    const group = [strs[i]]
    const sorted = strs[i].split('').sort().join('')
    for (let j = i + 1; j < strs.length; j++) {
      if (visited.has(j)) continue
      if (strs[j].split('').sort().join('') === sorted) {
        group.push(strs[j])
        visited.add(j)
      }
    }
    groups.push(group)
  }
  return groups
}`,
              bigO: "O(n² · k log k) time, O(n) space",
              why: "Hai vòng lặp lồng nhau, mỗi so sánh tốn O(k log k) để sắp xếp chuỗi dài k. Hash Map giảm xuống một vòng lặp duy nhất O(n).",
            },
            optimal: {
              code: `function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>()
  for (const word of strs) {
    // D\xf9ng chuỗi sắp xếp l\xe0m key
    const key = word.split('').sort().join('')
    if (!map.has(key)) map.set(key, [])
    map.get(key)!.push(word)
  }
  return Array.from(map.values())
}`,
              bigO: "O(n · k log k) time, O(n · k) space",
              insight:
                'Mọi anagram có cùng "chữ ký" khi sắp xếp ký tự. Cách tối ưu: dùng Hash Map với key là chuỗi đã sắp xếp để gom nhóm trong đúng 1 vòng lặp. Space O(n·k) để lưu tất cả chuỗi trong map. Trade-off: có thể tạo key O(26) dùng mảng đếm tần suất để bỏ k log k, nhưng code phức tạp hơn.',
            },
            walkthrough: [
              {
                description:
                  'word="eat". key="aet". map rỗng → set("aet", ["eat"]).',
                codeLineHighlight: 4,
                state: { word: "eat", key: "aet", map: { aet: ["eat"] } },
              },
              {
                description:
                  'word="tea". key="aet". map đã có "aet" → push "tea".',
                codeLineHighlight: 6,
                state: {
                  word: "tea",
                  key: "aet",
                  map: { aet: ["eat", "tea"] },
                },
              },
              {
                description:
                  'word="tan". key="ant". map chưa có → set("ant", ["tan"]).',
                codeLineHighlight: 4,
                state: {
                  word: "tan",
                  key: "ant",
                  map: { aet: ["eat", "tea"], ant: ["tan"] },
                },
              },
              {
                description:
                  'word="ate". key="aet". map đã có "aet" → push "ate".',
                codeLineHighlight: 6,
                state: {
                  word: "ate",
                  key: "aet",
                  map: { aet: ["eat", "tea", "ate"], ant: ["tan"] },
                },
              },
              {
                description:
                  'word="nat". key="ant". map đã có "ant" → push "nat".',
                codeLineHighlight: 6,
                state: {
                  word: "nat",
                  key: "ant",
                  map: { aet: ["eat", "tea", "ate"], ant: ["tan", "nat"] },
                },
              },
              {
                description:
                  'word="bat". key="abt". map chưa có → set("abt", ["bat"]). Hết mảng → trả về tất cả values.',
                codeLineHighlight: 8,
                state: {
                  map: {
                    aet: ["eat", "tea", "ate"],
                    ant: ["tan", "nat"],
                    abt: ["bat"],
                  },
                  result: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
                },
              },
            ],
            edgeCases: [
              "Mảng rỗng — return [] vì map không có phần tử nào.",
              "Tất cả chuỗi là anagram của nhau — 1 nhóm duy nhất.",
              'Chuỗi rỗng "" — key là "", tất cả chuỗi rỗng vào cùng nhóm.',
              'Chuỗi 1 ký tự — key là chính nó; "a" và "b" sẽ vào 2 nhóm riêng.',
              "Chuỗi rất dài — mảng đếm tần suất 26 ký tự làm key sẽ nhanh hơn sort: O(k) thay vì O(k log k).",
            ],
            vnNote:
              'Biến thể hay gặp: dùng mảng đếm thay vì sort để làm key — cần implement đúng cách serialize mảng thành string key như `[1,0,0,...]`.join(",").',
            relatedProblems: [
              "valid-anagram",
              "top-k-frequent-elements",
              "two-sum",
            ],
            relatedQaSlugs: [
              "13001-khi-nao-nen-dung-hash-map-thay-vi-duyet-mang",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Group Anagrams",
              url: "https://www.youtube.com/watch?v=vzdNOK2oB2E",
              type: "video",
              lang: "en",
              note: "phút 0-10",
            },
            {
              label: "LeetCode — Group Anagrams",
              url: "https://leetcode.com/problems/group-anagrams/",
              type: "docs",
              lang: "en",
            },
            {
              label:
                "GeeksforGeeks — Given a sequence of words, print all anagrams together",
              url: "https://www.geeksforgeeks.org/given-a-sequence-of-words-print-all-anagrams-together/",
              type: "article",
              lang: "en",
            },
          ],
        },
        {
          slug: "house-robber",
          title: { vi: "Tên Trộm Và Dãy Nhà", en: "House Robber" },
          pattern: "dp-1d",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng", "shopee-vn"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Một t\xean trộm đi dọc d\xe3y nh\xe0, mỗi nh\xe0 c\xf3 lượng tiền \`nums[i]\`. Kh\xf4ng được cướp 2 nh\xe0 liền kề (hệ thống b\xe1o động k\xedch hoạt). T\xecm số tiền tối đa c\xf3 thể lấy.

V\xed dụ:
\`\`\`ts
nums = [1, 2, 3, 1]
output = 4  // cướp nh\xe0 0 (1) + nh\xe0 2 (3)

nums = [2, 7, 9, 3, 1]
output = 12  // cướp nh\xe0 0 (2) + nh\xe0 2 (9) + nh\xe0 4 (1)
\`\`\`

Quyết định tại mỗi nh\xe0: cướp (lấy \`nums[i] + profit[i-2]\`) hoặc bỏ (giữ \`profit[i-1]\`). Chọn c\xe1i lớn hơn.`,
            bruteForce: {
              code: `// Đệ quy top-down kh\xf4ng c\xf3 memoization
function robNaive(nums: number[]): number {
  function dfs(i: number): number {
    if (i >= nums.length) return 0
    // tại nh\xe0 i: cướp hoặc bỏ
    return Math.max(
      nums[i] + dfs(i + 2),  // cướp nh\xe0 i, nhảy sang i+2
      dfs(i + 1)              // bỏ nh\xe0 i, đến i+1
    )
  }
  return dfs(0)
}`,
              bigO: "O(2ⁿ) time — mỗi nhà có 2 lựa chọn, tổng 2ⁿ nhánh đệ quy",
              why: "Tính lại bài toán con nhiều lần (ví dụ dfs(3) được gọi từ cả dfs(1) và dfs(2)). Memoization hoặc DP bottom-up khử trùng lặp này.",
            },
            optimal: {
              code: `function rob(nums: number[]): number {
  if (nums.length === 0) return 0
  if (nums.length === 1) return nums[0]

  // dp[i] = tiền tối đa c\xf3 thể lấy từ nums[0..i]
  const n = nums.length
  const dp = new Array(n).fill(0)
  dp[0] = nums[0]
  dp[1] = Math.max(nums[0], nums[1])

  for (let i = 2; i < n; i++) {
    dp[i] = Math.max(
      dp[i - 1],           // bỏ nh\xe0 i — giữ kết quả tốt nhất đến i-1
      dp[i - 2] + nums[i]  // cướp nh\xe0 i — cộng với kết quả tốt nhất đến i-2
    )
  }
  return dp[n - 1]
}

// Tối ưu space: chỉ cần 2 biến thay v\xec mảng dp
function robOptimal(nums: number[]): number {
  let prev2 = 0, prev1 = 0
  for (const num of nums) {
    const curr = Math.max(prev1, prev2 + num)
    prev2 = prev1
    prev1 = curr
  }
  return prev1
}`,
              bigO: "O(n) time, O(1) space — phiên bản tối ưu space chỉ dùng 2 biến",
              insight:
                "dp[i] chỉ phụ thuộc dp[i-1] và dp[i-2] — không cần lưu cả mảng. Dùng 2 biến trượt (prev1, prev2) giảm space từ O(n) xuống O(1). Đây là vòng lặp tối ưu hơn đệ quy cả về time (tránh call stack overhead) lẫn space. Trade-off: mảng dp đầy đủ dễ debug hơn, còn 2-biến thì gọn trong production.",
            },
            walkthrough: [
              {
                description: "nums=[2,7,9,3,1]. dp[0]=2, dp[1]=max(2,7)=7.",
                codeLineHighlight: 6,
                state: { dp: [2, 7, "?", "?", "?"] },
              },
              {
                description:
                  "i=2: dp[2]=max(dp[1]=7, dp[0]+nums[2]=2+9=11)=11.",
                codeLineHighlight: 10,
                state: { dp: [2, 7, 11, "?", "?"] },
              },
              {
                description:
                  "i=3: dp[3]=max(dp[2]=11, dp[1]+nums[3]=7+3=10)=11.",
                codeLineHighlight: 10,
                state: { dp: [2, 7, 11, 11, "?"] },
              },
              {
                description:
                  "i=4: dp[4]=max(dp[3]=11, dp[2]+nums[4]=11+1=12)=12. Trả về dp[4]=12.",
                codeLineHighlight: 10,
                state: { dp: [2, 7, 11, 11, 12], output: 12 },
              },
            ],
            edgeCases: [
              "nums rỗng → trả về 0.",
              "nums có 1 phần tử → trả về nums[0].",
              "nums=[0,0,...,0] → trả về 0.",
              "Tất cả số bằng nhau: nums=[5,5,5,5] → dp=[5,5,10,10] → 10 (cướp nhà 0 và 2).",
              "Số rất lớn: không bị tràn với số nguyên 32-bit trong JavaScript (dùng number).",
            ],
            vnNote:
              'Biến thể hay gặp: "House Robber II" — dãy nhà xếp thành vòng tròn (nhà đầu và cuối là hàng xóm). Giải bằng cách chạy rob 2 lần: một lần bỏ nhà cuối, một lần bỏ nhà đầu, lấy max. Biến thể khác: "House Robber III" — nhà xếp theo cây nhị phân, cần DFS + DP trên cây.',
            relatedProblems: ["climbing-stairs", "maximum-subarray-of-size-k"],
            relatedQaSlugs: [
              "13007-quy-hoach-dong-1-chieu-khi-nao-dung-va-sao-biet-duoc",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — House Robber (DP 1D)",
              url: "https://www.youtube.com/watch?v=73r3KWiEvyk",
              type: "video",
              lang: "en",
              note: "phút 0-12",
            },
            {
              label: "LeetCode — House Robber #198",
              url: "https://leetcode.com/problems/house-robber/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Dynamic Programming visualization",
              url: "https://visualgo.net/en/recursion",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "insert-interval",
          title: { vi: "Chèn Một Khoảng", en: "Insert Interval" },
          pattern: "intervals",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["shopee-vn"],
          estimatedMinutes: 30,
          premium: !0,
          sections: {
            intro: `Cho danh s\xe1ch c\xe1c khoảng (intervals) đ\xe3 sắp xếp tăng dần theo start v\xe0 kh\xf4ng chồng nhau, c\xf9ng một khoảng mới \`newInterval\`. Ch\xe8n newInterval v\xe0o, gộp nếu chồng, giữ kết quả vẫn sắp xếp v\xe0 kh\xf4ng chồng.

\`\`\`ts
intervals = [[1,3],[6,9]], newInterval = [2,5]
output    = [[1,5],[6,9]]   // [2,5] chồng [1,3] → gộp th\xe0nh [1,5]
\`\`\`

V\xec input đ\xe3 sắp xếp, ta qu\xe9t một lần theo 3 giai đoạn: c\xe1c khoảng nằm hẳn trước newInterval, c\xe1c khoảng chồng newInterval (gộp lại), rồi phần c\xf2n lại nằm sau.`,
            bruteForce: {
              code: `function insertNaive(intervals: number[][], newInterval: number[]): number[][] {
  const all = [...intervals, newInterval]
  all.sort((a, b) => a[0] - b[0])  // input vốn đ\xe3 sắp xếp → sort lại l\xe0 thừa
  // ... rồi chạy đ\xfang thuật to\xe1n Merge Intervals tr\xean 'all'
  return mergeIntervals(all)
}`,
              bigO: "O(n log n) time",
              why: "Cách này nhét newInterval vào rồi sắp xếp lại và gộp như bài Merge Intervals. Đúng nhưng phí bước sắp xếp vì input đã sắp xếp sẵn — quét tuyến tính chỉ tốn O(n).",
            },
            optimal: {
              code: `function insert(intervals: number[][], newInterval: number[]): number[][] {
  const result: number[][] = []
  let i = 0
  const n = intervals.length

  // 1. Khoảng kết th\xfac trước newInterval → giữ nguy\xean
  while (i < n && intervals[i][1] < newInterval[0]) {
    result.push(intervals[i++])
  }

  // 2. Khoảng chồng newInterval → gộp dần v\xe0o newInterval
  while (i < n && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0])
    newInterval[1] = Math.max(newInterval[1], intervals[i][1])
    i++
  }
  result.push(newInterval)

  // 3. Phần c\xf2n lại nằm sau → giữ nguy\xean
  while (i < n) result.push(intervals[i++])

  return result
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                "Cách tối ưu tận dụng input đã sắp xếp: giai đoạn 1 đẩy thẳng các khoảng kết thúc trước newInterval. Giai đoạn 2 gặp khoảng có `start <= newInterval.end` thì gộp (lấy min start, max end). Giai đoạn 3 đẩy nốt phần sau. Mỗi khoảng được xét đúng một lần.",
            },
            walkthrough: [
              {
                description:
                  "intervals=[[1,3],[6,9]], new=[2,5]. GĐ1: intervals[0].end=3 < new.start=2? Không → bỏ qua.",
                codeLineHighlight: 6,
                state: { i: 0, result: [] },
              },
              {
                description:
                  "GĐ2: intervals[0].start=1 <= new.end=5 → gộp. new=[min(2,1),max(5,3)]=[1,5]. i=1.",
                codeLineHighlight: 13,
                state: { i: 1, newInterval: [1, 5] },
              },
              {
                description:
                  "GĐ2 tiếp: intervals[1].start=6 <= new.end=5? Không → dừng. push new=[1,5]. result=[[1,5]].",
                codeLineHighlight: 16,
                state: { i: 1, result: [[1, 5]] },
              },
              {
                description:
                  "GĐ3: i=1 < 2 → push intervals[1]=[6,9]. result=[[1,5],[6,9]].",
                codeLineHighlight: 19,
                state: {
                  result: [
                    [1, 5],
                    [6, 9],
                  ],
                },
              },
            ],
            edgeCases: [
              "intervals rỗng → chỉ trả về [newInterval].",
              "newInterval nằm trước tất cả → GĐ2 không gộp gì, push ngay rồi GĐ3 đẩy phần còn lại.",
              "newInterval nằm sau tất cả → GĐ1 đẩy hết, rồi push newInterval ở cuối.",
              "newInterval phủ trùm mọi khoảng → GĐ2 gộp tất cả thành một khoảng lớn.",
            ],
            vnNote:
              "Cùng nhóm với Merge Intervals. Điểm khác cốt lõi: input đã sắp xếp và không chồng, nên không cần sắp xếp lại — đây chính là chỗ phỏng vấn muốn thấy bạn đạt O(n) thay vì O(n log n).",
            relatedProblems: ["merge-intervals"],
            relatedQaSlugs: [
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Thuật toán sắp xếp",
              url: "https://wiki.vnoi.info/algo/basic/sorting",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Insert Interval",
              url: "https://www.youtube.com/watch?v=A8NUOmlwOlM",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Insert Interval #57",
              url: "https://leetcode.com/problems/insert-interval/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "invert-binary-tree",
          title: { vi: "Lật Ngược Cây Nhị Phân", en: "Invert Binary Tree" },
          pattern: "dfs",
          tracks: ["intermediate"],
          difficulty: "easy",
          companies: ["fpt", "tiki"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho \`root\` của một c\xe2y nhị ph\xe2n (Binary Tree). Lật ngược c\xe2y — đổi chỗ con tr\xe1i v\xe0 con phải tại mọi node — rồi trả về root.

\`\`\`ts
class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
}

//      4                4
//    /   \\            /   \\
//   2     7    →     7     2
//  / \\   / \\       / \\   / \\
// 1   3 6   9      9   6 3   1
\`\`\`

Lật c\xe2y l\xe0 b\xe0i tập đệ quy kinh điển: tại mỗi node, đổi chỗ hai con rồi lật tiếp hai c\xe2y con. Đ\xe2y l\xe0 một dạng duyệt theo chiều s\xe2u (DFS).`,
            optimal: {
              code: `function invertTree(root: TreeNode | null): TreeNode | null {
  if (!root) return null

  // Lật hai c\xe2y con trước, rồi đổi chỗ
  const left = invertTree(root.left)
  const right = invertTree(root.right)
  root.left = right
  root.right = left

  return root
}`,
              bigO: "O(n) time, O(h) space (h là chiều cao cây, do ngăn xếp đệ quy)",
              insight:
                "Đệ quy theo chiều sâu là cách tối ưu: gọi lật cho cây con trái và phải, sau đó hoán đổi hai con tại node hiện tại. Mỗi node được thăm đúng một lần → O(n). Bộ nhớ phụ là độ sâu của ngăn xếp đệ quy, tệ nhất O(n) với cây lệch, tốt nhất O(log n) với cây cân.",
            },
            walkthrough: [
              {
                description:
                  "invertTree(4): root tồn tại → đệ quy xuống hai cây con.",
                codeLineHighlight: 4,
                state: { node: 4 },
              },
              {
                description: "Tại node 2: đổi chỗ con → left=3, right=1.",
                codeLineHighlight: 7,
                state: { node: 2, left: 3, right: 1 },
              },
              {
                description: "Tại node 7: đổi chỗ con → left=9, right=6.",
                codeLineHighlight: 7,
                state: { node: 7, left: 9, right: 6 },
              },
              {
                description:
                  "Quay lại node 4: root.left=node7(đã lật), root.right=node2(đã lật) → toàn cây phản chiếu.",
                codeLineHighlight: 7,
                state: { node: 4, left: 7, right: 2 },
              },
            ],
            edgeCases: [
              "root = null (cây rỗng) → trả về null ngay.",
              "Một node duy nhất → không có con để đổi → trả về chính nó.",
              "Cây lệch hẳn một bên (chỉ có con trái) → sau khi lật, nhánh chuyển sang con phải.",
              "Cây cân đầy đủ → mọi cặp con đều được hoán đổi.",
            ],
            vnNote:
              "Bản lặp (không đệ quy): dùng hàng đợi (queue) duyệt theo tầng hoặc ngăn xếp (stack) duyệt sâu, tại mỗi node đổi chỗ hai con. Cùng O(n). Hỏi cả hai cách là tình huống phỏng vấn hay gặp.",
            relatedProblems: [
              "binary-tree-level-order-traversal",
              "number-of-islands",
            ],
            relatedQaSlugs: [
              "13009-phan-biet-3-cach-duyet-cay-nhi-phan-preorder-inorder-postorder",
              "13005-khi-nao-dung-bfs-khi-nao-dfs",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Cây (Tree)",
              url: "https://wiki.vnoi.info/translate/wcipeg/tree",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Invert Binary Tree (DFS)",
              url: "https://www.youtube.com/watch?v=OnSn2XEQ4MY",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Invert Binary Tree #226",
              url: "https://leetcode.com/problems/invert-binary-tree/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Binary Tree (cây nhị phân)",
              url: "https://visualgo.net/en/bst",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "jump-game",
          title: { vi: "Trò Chơi Nhảy", en: "Jump Game" },
          pattern: "greedy",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho mảng \`nums\`, \`nums[i]\` l\xe0 số bước tối đa c\xf3 thể nhảy từ \xf4 i. Bắt đầu ở \xf4 0, trả về \`true\` nếu nhảy được tới \xf4 cuối c\xf9ng.

\`\`\`ts
nums = [2,3,1,1,4] → true   // 0→1→4 hoặc 0→2→3→4
nums = [3,2,1,0,4] → false  // kẹt ở \xf4 c\xf3 gi\xe1 trị 0, kh\xf4ng vượt qua được
\`\`\`

\xdd ch\xednh kiểu tham lam (Greedy): qu\xe9t từ phải sang tr\xe1i, giữ "đ\xedch gần nhất chạm được". Nếu từ \xf4 i nhảy tới được đ\xedch đ\xf3, th\xec i trở th\xe0nh đ\xedch mới. Cuối c\xf9ng kiểm tra đ\xedch đ\xe3 l\xf9i về \xf4 0 chưa.`,
            bruteForce: {
              code: `function canJumpDP(nums: number[]): boolean {
  const n = nums.length
  const reachable = new Array(n).fill(false)
  reachable[n - 1] = true
  for (let i = n - 2; i >= 0; i--) {
    // thử mọi bước nhảy từ \xf4 i
    for (let step = 1; step <= nums[i]; step++) {
      if (reachable[i + step]) { reachable[i] = true; break }
    }
  }
  return reachable[0]
}`,
              bigO: "O(n²) time, O(n) space",
              why: 'Cách này thử mọi bước nhảy tại mỗi ô và lưu bảng "có tới được không" → O(n²). Chỉ cần theo dõi một biến đích gần nhất là đủ, giảm về O(n) time, O(1) space.',
            },
            optimal: {
              code: `function canJump(nums: number[]): boolean {
  let goal = nums.length - 1  // đ\xedch cần chạm tới

  // Qu\xe9t từ phải sang: nếu từ \xf4 i nhảy tới được goal th\xec goal = i
  for (let i = nums.length - 2; i >= 0; i--) {
    if (i + nums[i] >= goal) {
      goal = i
    }
  }

  return goal === 0
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Cách tối ưu đi ngược từ ô áp chót. Nếu `i + nums[i] >= goal` thì từ i có thể nhảy chạm đích hiện tại → kéo đích về i. Lựa chọn tham lam này đúng vì chỉ cần tồn tại một ô trung gian nối tới đích. Nếu cuối cùng đích lùi về 0 thì xuất phát điểm tới được ô cuối.",
            },
            walkthrough: [
              {
                description: "nums=[2,3,1,1,4]. goal = 4 (ô cuối).",
                codeLineHighlight: 1,
                state: { goal: 4 },
              },
              {
                description: "i=3: 3+nums[3]=3+1=4 >= 4 → goal=3.",
                codeLineHighlight: 6,
                state: { i: 3, goal: 3 },
              },
              {
                description:
                  "i=2: 2+1=3 >= 3 → goal=2. i=1: 1+3=4 >= 2 → goal=1.",
                codeLineHighlight: 6,
                state: { i: 1, goal: 1 },
              },
              {
                description:
                  "i=0: 0+2=2 >= 1 → goal=0. Kết thúc: goal===0 → true.",
                codeLineHighlight: 10,
                state: { goal: 0, result: !0 },
              },
            ],
            edgeCases: [
              "Một phần tử → đã ở đích sẵn → true.",
              "Ô đầu = 0 mà mảng dài hơn 1 → không nhảy đi đâu được → false.",
              "Có ô 0 ở giữa → nếu một ô trước đó nhảy vượt qua được thì vẫn true.",
              "Giá trị nhảy lớn hơn cả mảng → vượt đích thoải mái, vẫn đúng.",
            ],
            vnNote:
              'Biến thể Jump Game II hỏi số bước nhảy ít nhất: dùng tham lam theo "tầng" (mỗi tầng là vùng chạm được sau k bước), giống BFS trên mảng. Bài gốc này chỉ hỏi có tới được hay không.',
            relatedProblems: ["best-time-to-buy-sell-stock"],
            relatedQaSlugs: [
              "13007-quy-hoach-dong-1-chieu-khi-nao-dung-va-sao-biet-duoc",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Tham lam (Greedy)",
              url: "https://wiki.vnoi.info/algo/greedy-new",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Jump Game (Greedy)",
              url: "https://www.youtube.com/watch?v=Yan0cv2cLy8",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Jump Game #55",
              url: "https://leetcode.com/problems/jump-game/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "linked-list-cycle",
          title: {
            vi: "Phát Hiện Chu Trình Trong Danh Sách",
            en: "Linked List Cycle",
          },
          pattern: "linked-list",
          tracks: ["intermediate"],
          difficulty: "easy",
          companies: ["vng"],
          estimatedMinutes: 20,
          premium: !0,
          sections: {
            intro: `Cho \`head\` của một danh s\xe1ch li\xean kết (linked list). Trả về \`true\` nếu danh s\xe1ch c\xf3 chu tr\xecnh — tức tồn tại một node m\xe0 đi theo \`next\` m\xe3i sẽ quay lại n\xf3.

\`\`\`ts
// 3 → 2 → 0 → -4
//     ↑_________|   (-4.next trỏ về node 2)  → true

// 1 → 2 → null                               → false
\`\`\`

C\xf3 chu tr\xecnh th\xec duyệt \`next\` sẽ chạy v\xf4 tận. Mẹo kinh điển: hai con trỏ chạy lệch tốc độ (nhanh & chậm). Nếu c\xf3 v\xf2ng, con trỏ nhanh sẽ "đuổi kịp" con trỏ chậm b\xean trong v\xf2ng.`,
            bruteForce: {
              code: `function hasCycleSet(head: ListNode | null): boolean {
  const seen = new Set<ListNode>()
  for (let node = head; node; node = node.next) {
    if (seen.has(node)) return true  // gặp lại node đ\xe3 thăm → c\xf3 chu tr\xecnh
    seen.add(node)
  }
  return false  // chạm null → c\xf3 điểm cuối, kh\xf4ng v\xf2ng
}`,
              bigO: "O(n) time, O(n) space",
              why: "Cách này lưu mọi node đã thăm vào một Set để phát hiện lặp lại. Đúng nhưng tốn O(n) bộ nhớ; kỹ thuật nhanh & chậm đạt cùng O(n) time mà chỉ O(1) bộ nhớ.",
            },
            optimal: {
              code: `function hasCycle(head: ListNode | null): boolean {
  let slow = head
  let fast = head

  while (fast && fast.next) {
    slow = slow!.next          // đi 1 bước
    fast = fast.next.next      // đi 2 bước
    if (slow === fast) return true  // gặp nhau → c\xf3 chu tr\xecnh
  }

  return false  // fast chạm null → danh s\xe1ch c\xf3 điểm cuối
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                'Cách tối ưu: con trỏ chậm đi 1 bước, con trỏ nhanh đi 2 bước (thuật toán Floyd "rùa và thỏ"). Nếu không có vòng, con trỏ nhanh sẽ chạm null. Nếu có vòng, khoảng cách giữa hai con trỏ trong vòng giảm 1 mỗi bước nên chắc chắn gặp nhau. Không cần bộ nhớ phụ.',
            },
            walkthrough: [
              {
                description:
                  "Danh sách A→B→C→B (C.next trỏ về B). Khởi tạo slow=A, fast=A.",
                codeLineHighlight: 2,
                state: { slow: "A", fast: "A" },
              },
              {
                description:
                  "fast và fast.next tồn tại → slow=B (1 bước), fast=C (2 bước). Chưa gặp.",
                codeLineHighlight: 6,
                state: { slow: "B", fast: "C" },
              },
              {
                description:
                  "slow=C (1 bước), fast=C.next.next=B.next=C (2 bước). slow===fast=C → true.",
                codeLineHighlight: 7,
                state: { slow: "C", fast: "C", result: !0 },
              },
            ],
            edgeCases: [
              "head = null → vòng lặp không chạy → false.",
              "Một node, không tự trỏ → fast.next là null → false.",
              "Một node tự trỏ vào chính nó (node.next = node) → slow và fast gặp nhau ngay → true.",
              "Danh sách dài không vòng → fast chạm null sau ~n/2 bước → false.",
            ],
            vnNote:
              "Biến thể nâng (Linked List Cycle II): trả về node bắt đầu chu trình. Sau khi slow gặp fast, đưa một con trỏ về head rồi cho cả hai đi từng bước một — điểm chúng gặp lại chính là đầu vòng.",
            relatedProblems: ["reverse-linked-list", "merge-two-sorted-lists"],
            relatedQaSlugs: [
              "13003-khi-nao-dung-two-pointer-thay-vi-hash-map-cho-bai-tim-cap",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Mảng và danh sách liên kết",
              url: "https://wiki.vnoi.info/algo/data-structures/array-vs-linked-lists",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Linked List Cycle (Floyd Tortoise & Hare)",
              url: "https://www.youtube.com/watch?v=gBTe7lFR3vc",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Linked List Cycle #141",
              url: "https://leetcode.com/problems/linked-list-cycle/",
              type: "docs",
              lang: "en",
            },
            {
              label: "Wikipedia — Cycle detection (Floyd)",
              url: "https://en.wikipedia.org/wiki/Cycle_detection",
              type: "article",
              lang: "en",
            },
          ],
        },
        {
          slug: "longest-increasing-subsequence",
          title: {
            vi: "Dãy Con Tăng Dài Nhất",
            en: "Longest Increasing Subsequence",
          },
          pattern: "dp-1d",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng"],
          estimatedMinutes: 35,
          premium: !0,
          sections: {
            intro: `Cho mảng số nguy\xean \`nums\`. T\xecm độ d\xe0i d\xe3y con tăng nghi\xeam ngặt (strictly increasing subsequence) d\xe0i nhất. D\xe3y con kh\xf4ng cần li\xean tiếp.

V\xed dụ:
\`\`\`ts
nums = [10, 9, 2, 5, 3, 7, 101, 18]
output = 4  // d\xe3y con: [2, 3, 7, 101] hoặc [2, 5, 7, 101]

nums = [0, 1, 0, 3, 2, 3]
output = 4  // d\xe3y con: [0, 1, 2, 3]

nums = [7, 7, 7, 7]
output = 1  // chỉ 1 phần tử (tăng nghi\xeam ngặt, kh\xf4ng c\xf3 2 phần tử bằng nhau)
\`\`\`

Điểm quan trọng: "d\xe3y con" (subsequence) kh\xe1c "d\xe3y con li\xean tiếp" (subarray) — c\xf3 thể bỏ qua phần tử giữa.`,
            bruteForce: {
              code: `// DP O(n\xb2) — kinh điển, đủ cho phỏng vấn
function lengthOfLIS(nums: number[]): number {
  const n = nums.length
  if (n === 0) return 0  // mảng rỗng → LIS = 0 (tr\xe1nh Math.max(...[]) = -Infinity)
  // dp[i] = độ d\xe0i LIS kết th\xfac tại vị tr\xed i
  const dp = new Array(n).fill(1)

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        // nums[i] c\xf3 thể nối sau nums[j]
        dp[i] = Math.max(dp[i], dp[j] + 1)
      }
    }
  }
  return Math.max(...dp)
}`,
              bigO: "O(n²) time, O(n) space",
              why: "Với mỗi vị trí i, xét tất cả j < i để tìm phần tử nhỏ hơn có thể đứng trước. Đủ tốt cho n ≤ 2500, nhưng với n = 10⁵ cần O(n log n).",
            },
            optimal: {
              code: `// O(n log n) d\xf9ng binary search — "patience sorting" variant
function lengthOfLIS(nums: number[]): number {
  // tails[i] = phần tử nhỏ nhất kết th\xfac d\xe3y con tăng độ d\xe0i i+1
  const tails: number[] = []

  for (const num of nums) {
    let lo = 0, hi = tails.length

    // binary search: t\xecm vị tr\xed đầu ti\xean tails[mid] >= num
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (tails[mid] < num) lo = mid + 1
      else hi = mid
    }

    tails[lo] = num  // thay thế hoặc th\xeam mới
    // nếu lo === tails.length → num lớn hơn mọi phần tử → extend
    // nếu lo < tails.length → replace để tối ưu cho tương lai
  }

  return tails.length
}`,
              bigO: "O(n log n) time, O(n) space",
              insight:
                'Mảng `tails` không lưu LIS thực sự, mà lưu "phần tử cuối nhỏ nhất" cho mỗi độ dài dãy con tăng. Vì `tails` luôn tăng dần → dùng tìm kiếm nhị phân (binary search) để tìm chỗ thay thế. Mỗi số mới hoặc nối thêm vào cuối (nếu lớn nhất) hoặc thay một phần tử để mở đường cho dãy dài hơn về sau. Đây là cách nhanh nhất cho bài này: mọi thuật toán dựa trên so sánh đều không thể nhanh hơn O(n log n).',
            },
            walkthrough: [
              {
                description: "nums=[10,9,2,5,3,7,101,18]. tails=[].",
                codeLineHighlight: 3,
                state: { tails: [] },
              },
              {
                description:
                  "num=10: tails rỗng, lo=0=tails.length → tails=[10].",
                codeLineHighlight: 14,
                state: { num: 10, tails: [10] },
              },
              {
                description:
                  "num=9: binary search trong [10]: tails[0]=10 ≥ 9 → lo=0. tails[0]=9 → tails=[9].",
                codeLineHighlight: 14,
                state: { num: 9, tails: [9] },
              },
              {
                description:
                  "num=2→tails=[2]. num=5: 2<5→lo=1=len→tails=[2,5]. num=3: tails[1]=5≥3, tails[0]=2<3→lo=1→tails=[2,3]. num=7→tails=[2,3,7]. num=101→tails=[2,3,7,101].",
                codeLineHighlight: 14,
                state: { tails: [2, 3, 7, 101] },
              },
              {
                description:
                  "num=18: binary search trong [2,3,7,101]: 7<18, 101≥18 → lo=3. tails[3]=18 → tails=[2,3,7,18]. Trả về tails.length=4.",
                codeLineHighlight: 19,
                state: { tails: [2, 3, 7, 18], output: 4 },
              },
            ],
            edgeCases: [
              "nums rỗng → trả về 0 (tails.length=0).",
              "nums có 1 phần tử → trả về 1.",
              "Mảng đã tăng hoàn toàn: [1,2,3,4] → output=4.",
              "Mảng giảm hoàn toàn: [4,3,2,1] → mỗi số đều replace tails[0] → tails=[1] → output=1.",
              "Phần tử bằng nhau liên tiếp: [1,1,1] → tails luôn=[1] → output=1 (tăng nghiêm ngặt).",
            ],
            vnNote:
              'Nên biết cả 2 cách: O(n²) DP (dễ trình bày) và O(n log n) dùng mảng tails + binary search (ấn tượng hơn). Biến thể: "Longest Common Subsequence" (LCS) — DP 2D, O(mn). Câu hỏi mở rộng: "đếm số dãy LIS" cần thêm mảng count song song với dp.',
            relatedProblems: ["house-robber", "climbing-stairs"],
            relatedQaSlugs: [
              "13007-quy-hoach-dong-1-chieu-khi-nao-dung-va-sao-biet-duoc",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label:
                "NeetCode — Longest Increasing Subsequence (DP + Binary Search)",
              url: "https://www.youtube.com/watch?v=cjWnW0hdF1Y",
              type: "video",
              lang: "en",
              note: "phút 0-18",
            },
            {
              label: "LeetCode — Longest Increasing Subsequence #300",
              url: "https://leetcode.com/problems/longest-increasing-subsequence/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — DP visualization",
              url: "https://visualgo.net/en/recursion",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "longest-repeating-character-replacement",
          title: {
            vi: "Chuỗi Dài Nhất Sau Khi Thay Ký Tự",
            en: "Longest Repeating Character Replacement",
          },
          pattern: "sliding-window",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["shopee-vn", "vng"],
          estimatedMinutes: 30,
          premium: !0,
          sections: {
            intro: `Cho chuỗi \`s\` chỉ gồm chữ hoa A-Z v\xe0 số nguy\xean \`k\`. Bạn được ph\xe9p thay thế tối đa \`k\` k\xfd tự bất kỳ trong chuỗi bằng bất kỳ chữ hoa n\xe0o kh\xe1c. T\xecm độ d\xe0i chuỗi con d\xe0i nhất sau khi thay thế m\xe0 chỉ chứa duy nhất một loại k\xfd tự.

V\xed dụ:
\`\`\`ts
s = "AABABBA", k = 1
output = 4
// Đoạn "AABA" (index 0..3) c\xf3 3 chữ "A", 1 chữ "B".
// Thay 1 chữ "B" → "AAAA", độ d\xe0i 4. Với k=1 kh\xf4ng thể d\xe0i hơn.

s = "ABAB", k = 2
output = 4  // thay 2 "B" → "AAAA"
\`\`\`

Chiến lược: cửa sổ hợp lệ khi số k\xfd tự cần thay = (k\xedch thước cửa sổ − số k\xfd tự xuất hiện nhiều nhất) ≤ k.`,
            bruteForce: {
              code: `function characterReplacement(s: string, k: number): number {
  let maxLen = 0
  for (let i = 0; i < s.length; i++) {
    const count = new Array(26).fill(0)
    let maxCount = 0
    for (let j = i; j < s.length; j++) {
      count[s.charCodeAt(j) - 65]++
      maxCount = Math.max(maxCount, count[s.charCodeAt(j) - 65])
      const windowSize = j - i + 1
      if (windowSize - maxCount <= k) maxLen = Math.max(maxLen, windowSize)
      else break  // kh\xf4ng thể tối ưu hơn khi vượt k
    }
  }
  return maxLen
}`,
              bigO: "O(n²) time, O(1) space",
              why: "Hai vòng lặp lồng nhau kiểm tra mọi chuỗi con. Có thể cải thiện vì khi cửa sổ [i..j] không hợp lệ, ta không cần mở rộng thêm — nhưng vẫn phải thử lại từ i+1.",
            },
            optimal: {
              code: `function characterReplacement(s: string, k: number): number {
  const count = new Array(26).fill(0)
  let left = 0
  let maxCount = 0  // số lần xuất hiện của k\xfd tự phổ biến nhất trong cửa sổ
  let maxLen = 0

  for (let right = 0; right < s.length; right++) {
    const idx = s.charCodeAt(right) - 65
    count[idx]++
    maxCount = Math.max(maxCount, count[idx])

    // Nếu cần thay nhiều hơn k k\xfd tự → thu hẹp từ tr\xe1i
    while ((right - left + 1) - maxCount > k) {
      count[s.charCodeAt(left) - 65]--
      left++
      // maxCount c\xf3 thể kh\xf4ng c\xf2n ch\xednh x\xe1c, nhưng kh\xf4ng cần cập nhật:
      // cửa sổ chỉ mở rộng khi maxCount tăng, n\xean maxLen chỉ tăng khi hợp lệ
    }
    maxLen = Math.max(maxLen, right - left + 1)
  }
  return maxLen
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Cửa sổ trượt (Sliding Window) biến đổi kích thước. Key insight: chỉ cần biết ký tự phổ biến nhất trong cửa sổ (`maxCount`) để tính số ký tự cần thay. `maxCount` chỉ cần tăng (không cần giảm khi thu hẹp) vì cửa sổ nhỏ hơn cũ sẽ không cho kết quả tối ưu hơn.",
            },
            walkthrough: [
              {
                description:
                  's="AABABBA", k=1. right=0: "A", count[A]=1, maxCount=1. (1-1)=0≤k. maxLen=1.',
                codeLineHighlight: 6,
                state: {
                  left: 0,
                  right: 0,
                  maxCount: 1,
                  window: "A",
                  maxLen: 1,
                },
              },
              {
                description:
                  'right=1: "A", count[A]=2, maxCount=2. (2-2)=0≤k. maxLen=2.',
                codeLineHighlight: 6,
                state: {
                  left: 0,
                  right: 1,
                  maxCount: 2,
                  window: "AA",
                  maxLen: 2,
                },
              },
              {
                description:
                  'right=2: "B", count[B]=1, maxCount=2. (3-2)=1≤k=1. maxLen=3.',
                codeLineHighlight: 6,
                state: {
                  left: 0,
                  right: 2,
                  maxCount: 2,
                  window: "AAB",
                  maxLen: 3,
                },
              },
              {
                description:
                  'right=3: "A", count[A]=3, maxCount=3. (4-3)=1≤k=1. maxLen=4.',
                codeLineHighlight: 6,
                state: {
                  left: 0,
                  right: 3,
                  maxCount: 3,
                  window: "AABA",
                  maxLen: 4,
                },
              },
              {
                description:
                  'right=4: "B", count[B]=2, maxCount=3. (5-3)=2>k=1 → thu hẹp: left=1, count[A]=2. Cửa sổ "ABAB", (4-3)=1≤k → OK. maxLen=4.',
                codeLineHighlight: 12,
                state: {
                  left: 1,
                  right: 4,
                  maxCount: 3,
                  window: "ABAB",
                  maxLen: 4,
                },
              },
            ],
            edgeCases: [
              "k=0: không thay ký tự nào, kết quả là dài nhất chuỗi con chứa một ký tự lặp liên tục.",
              "k ≥ n: toàn bộ chuỗi hợp lệ, trả về n.",
              "Tất cả ký tự giống nhau: maxCount=n, không cần thay, trả về n. Kết quả là độ dài của mảng đầu vào.",
              "Chuỗi 1 ký tự: trả về 1.",
              'k lớn nhưng không bằng n: s="ABCDE", k=2 → cửa sổ 3 phần tử hợp lệ (thay 2 trong 3), trả về 3.',
            ],
            vnNote:
              "Biến thể hay gặp: trả về chuỗi con thực sự thay vì chỉ độ dài. Biến thể nâng cao: cho phép tối đa k lần hoán đổi vị trí — logic khác nhau hoàn toàn.",
            relatedProblems: [
              "longest-substring-no-repeat",
              "permutation-in-string",
            ],
            relatedQaSlugs: [
              "13002-khi-nao-dung-sliding-window-phan-biet-fixed-size-va-variable-size",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Longest Repeating Character Replacement",
              url: "https://www.youtube.com/watch?v=gqXU1UyA8pk",
              type: "video",
              lang: "en",
              note: "phút 0-15",
            },
            {
              label: "LeetCode — Longest Repeating Character Replacement #424",
              url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
              type: "docs",
              lang: "en",
            },
            {
              label: "GeeksforGeeks — Sliding Window overview",
              url: "https://www.geeksforgeeks.org/window-sliding-technique/",
              type: "article",
              lang: "en",
            },
          ],
        },
        {
          slug: "longest-substring-no-repeat",
          title: {
            vi: "Chuỗi Con Dài Nhất Không Ký Tự Lặp",
            en: "Longest Substring Without Repeating Characters",
          },
          pattern: "sliding-window",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["shopee-vn", "tiki"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho chuỗi \`s\`, t\xecm độ d\xe0i chuỗi con d\xe0i nhất kh\xf4ng chứa k\xfd tự lặp lại.

V\xed dụ:
\`\`\`ts
s = "abcabcbb"
output = 3  // "abc" — chuỗi con d\xe0i nhất kh\xf4ng lặp

s = "bbbbb"
output = 1  // "b"

s = "pwwkew"
output = 3  // "wke"
\`\`\`

Chuỗi con ở đ\xe2y l\xe0 đoạn li\xean tục (substring) chứ kh\xf4ng phải d\xe3y con rời rạc (subsequence). K\xfd tự c\xf3 thể l\xe0 chữ, số hay k\xfd hiệu Unicode bất kỳ.`,
            bruteForce: {
              code: `function lengthOfLongestSubstring(s: string): number {
  let maxLen = 0
  for (let i = 0; i < s.length; i++) {
    const seen = new Set<string>()
    for (let j = i; j < s.length; j++) {
      if (seen.has(s[j])) break  // gặp k\xfd tự lặp → dừng chuỗi n\xe0y
      seen.add(s[j])
      maxLen = Math.max(maxLen, j - i + 1)
    }
  }
  return maxLen
}`,
              bigO: "O(n²) time, O(min(n, m)) space — m là kích thước bảng ký tự",
              why: "Hai vòng lặp lồng nhau kiểm tra mọi cặp (i, j). Với chuỗi 10⁴ ký tự → 10⁸ bước. Có thể rút gọn vì khi biết chuỗi [i..j] hợp lệ, ta không cần bắt đầu lại từ đầu.",
            },
            optimal: {
              code: `function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>()  // k\xfd tự → chỉ số xuất hiện gần nhất
  let left = 0
  let maxLen = 0

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    if (lastSeen.has(ch) && lastSeen.get(ch)! >= left) {
      // k\xfd tự lặp nằm trong cửa sổ hiện tại → thu hẹp từ tr\xe1i
      left = lastSeen.get(ch)! + 1
    }
    lastSeen.set(ch, right)
    maxLen = Math.max(maxLen, right - left + 1)
  }
  return maxLen
}`,
              bigO: "O(n) time, O(min(n, m)) space",
              insight:
                "Hình dung một cửa sổ trượt trên chuỗi, bên trong luôn là đoạn không có ký tự lặp. Mỗi bước kéo mép phải `right` thêm một ký tự; nếu ký tự đó đã nằm trong cửa sổ, nhảy mép trái `left` tới ngay sau lần xuất hiện cũ — cả đoạn vi phạm bị bỏ lại sau lưng trong một nhịp, không co từng bước. Map lưu chỉ số gần nhất của mỗi ký tự để biết nhảy `left` tới đâu. Mỗi ký tự chỉ vào rồi ra cửa sổ đúng một lần → O(n).",
            },
            walkthrough: [
              {
                description:
                  's="abcabcbb". right=0: ch="a", chưa thấy → lastSeen={a:0}, maxLen=1.',
                codeLineHighlight: 5,
                state: {
                  left: 0,
                  right: 0,
                  ch: "a",
                  lastSeen: { a: 0 },
                  maxLen: 1,
                },
              },
              {
                description:
                  'right=1: ch="b", chưa thấy → lastSeen={a:0,b:1}, maxLen=2.',
                codeLineHighlight: 5,
                state: {
                  left: 0,
                  right: 1,
                  ch: "b",
                  lastSeen: { a: 0, b: 1 },
                  maxLen: 2,
                },
              },
              {
                description:
                  'right=2: ch="c", chưa thấy → lastSeen={a:0,b:1,c:2}, maxLen=3.',
                codeLineHighlight: 5,
                state: {
                  left: 0,
                  right: 2,
                  ch: "c",
                  lastSeen: { a: 0, b: 1, c: 2 },
                  maxLen: 3,
                },
              },
              {
                description:
                  'right=3: ch="a", lastSeen[a]=0 >= left=0 → left=0+1=1. Cập nhật lastSeen[a]=3. maxLen vẫn 3.',
                codeLineHighlight: 7,
                state: {
                  left: 1,
                  right: 3,
                  ch: "a",
                  lastSeen: { a: 3, b: 1, c: 2 },
                  maxLen: 3,
                },
              },
              {
                description:
                  'right=4: ch="b", lastSeen[b]=1 >= left=1 → left=2. Cập nhật lastSeen[b]=4. maxLen=max(3,3)=3.',
                codeLineHighlight: 7,
                state: {
                  left: 2,
                  right: 4,
                  ch: "b",
                  lastSeen: { a: 3, b: 4, c: 2 },
                  maxLen: 3,
                },
              },
              {
                description:
                  'Kết thúc: maxLen=3 ("abc" hoặc "bca" hoặc "cab" — đều dài 3).',
                codeLineHighlight: 12,
                state: { output: 3 },
              },
            ],
            edgeCases: [
              'Chuỗi rỗng s="": vòng lặp không chạy, trả về maxLen=0.',
              'Tất cả ký tự giống nhau s="aaaa": mỗi bước left nhảy lên right, maxLen=1.',
              'Tất cả ký tự khác nhau s="abcd": cửa sổ mở rộng liên tục, maxLen=n.',
              'Ký tự lặp nằm ngoài cửa sổ: s="abba" — khi right=3 gặp "a" lần 2, lastSeen[a]=0 < left=2 → không thu hẹp (đây là trường hợp biên hay bị bỏ sót nếu dùng Set thay Map).',
              "Chuỗi Unicode hoặc ký tự đặc biệt: Map xử lý đúng vì key là string.",
            ],
            vnNote:
              "Biến thể hay gặp: cho phép tối đa k ký tự lặp (Longest Substring with At Most K Distinct Characters). Biến thể khác: chỉ xét chữ cái thường — cần normalize trước.",
            relatedProblems: [
              "permutation-in-string",
              "longest-repeating-character-replacement",
            ],
            relatedQaSlugs: [
              "13002-khi-nao-dung-sliding-window-phan-biet-fixed-size-va-variable-size",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label:
                "NeetCode — Longest Substring Without Repeating Characters",
              url: "https://www.youtube.com/watch?v=wiGpQwVHdE0",
              type: "video",
              lang: "en",
              note: "phút 0-12",
            },
            {
              label:
                "LeetCode — Longest Substring Without Repeating Characters #3",
              url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Hash Table",
              url: "https://visualgo.net/en/hashtable",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "maximum-subarray",
          title: { vi: "Đoạn Con Tổng Lớn Nhất", en: "Maximum Subarray" },
          pattern: "greedy",
          tracks: [],
          difficulty: "medium",
          companies: ["vng", "momo"],
          estimatedMinutes: 20,
          premium: !1,
          sections: {
            intro: `Cho mảng \`nums\` (c\xf3 thể c\xf3 số \xe2m). T\xecm đoạn con *liền kề* (subarray) c\xf3 tổng lớn nhất, trả về tổng đ\xf3.

V\xed dụ:
\`\`\`ts
nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
// đoạn [4, -1, 2, 1] c\xf3 tổng 6 — lớn nhất
output = 6
\`\`\`

Đoạn con phải liền nhau (kh\xf4ng được bỏ phần tử ở giữa) v\xe0 c\xf3 \xedt nhất 1 phần tử.`,
            bruteForce: {
              code: `function maxSubArray(nums: number[]): number {
  let best = -Infinity
  for (let i = 0; i < nums.length; i++) {
    let sum = 0
    for (let j = i; j < nums.length; j++) {
      sum += nums[j]
      best = Math.max(best, sum)
    }
  }
  return best
}`,
              bigO: "O(n²) time, O(1) space",
              why: "Thử mọi điểm bắt đầu i và cộng dồn tới mọi điểm kết thúc j. Đúng nhưng với n=10⁵ thì n² = 10¹⁰ phép cộng — quá chậm.",
            },
            optimal: {
              code: `function maxSubArray(nums: number[]): number {
  let curr = nums[0]  // tổng đoạn tốt nhất KẾT TH\xdaC tại i
  let best = nums[0]
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i])
    best = Math.max(best, curr)
  }
  return best
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Thuật toán Kadane. Tại mỗi vị trí, hỏi: nên *nối tiếp* đoạn phía trước (`curr + nums[i]`) hay *bắt đầu lại* từ chính `nums[i]`? Nếu `curr` đang âm thì nó chỉ kéo tổng đi xuống → vứt đi, bắt đầu mới. `best` ghi lại giá trị lớn nhất từng thấy. Tư duy tham lam: bỏ ngay tiền tố nào trở thành gánh nặng.",
            },
            walkthrough: [
              {
                description:
                  "Hình dung nums = [-2, 1, -3, 4, -1, 2]. Khởi tạo curr = best = nums[0] = −2.",
                codeLineHighlight: 2,
                state: { i: 0, curr: -2, best: -2 },
              },
              {
                description:
                  "i=1 (1): curr = max(1, −2+1=−1) = 1 (bắt đầu lại tốt hơn nối). best = max(−2, 1) = 1.",
                codeLineHighlight: 5,
                state: { i: 1, curr: 1, best: 1 },
              },
              {
                description:
                  "i=2 (−3): curr = max(−3, 1−3=−2) = −2. best vẫn 1. i=3 (4): curr = max(4, −2+4=2) = 4 → vứt tiền tố âm, bắt đầu lại. best = 4.",
                codeLineHighlight: 5,
                state: { i: 3, curr: 4, best: 4 },
              },
              {
                description:
                  "i=4 (−1): curr = max(−1, 4−1=3) = 3. i=5 (2): curr = max(2, 3+2=5) = 5. best = max(4, 5) = 5. Trả về 5 (đoạn [4,−1,2]).",
                codeLineHighlight: 6,
                state: { i: 5, curr: 5, best: 5, result: 5 },
              },
            ],
            edgeCases: [
              "Mảng toàn số âm ([-3, -1, -2]) → đáp án là số âm lớn nhất (−1), KHÔNG phải 0. Vì vậy khởi tạo bằng nums[0], đừng khởi tạo best = 0.",
              "Mảng 1 phần tử → trả chính phần tử đó.",
              "Khởi tạo `curr = 0` rồi cộng là bẫy: với mảng toàn âm sẽ trả 0 sai. Phải so `Math.max(nums[i], curr + nums[i])`.",
              "Số 0 xen kẽ không reset đoạn — chỉ tổng âm mới khiến nên bắt đầu lại.",
            ],
            vnNote:
              "NeetCode xếp bài này vào nhóm Greedy, nhưng nó cũng chính là quy hoạch động 1 chiều gọn lại còn O(1) bộ nhớ — nói rõ cả hai góc nhìn sẽ ghi điểm. Biến thể hay gặp: trả về *chỉ số* đoạn (lưu lại start/end khi cập nhật best), hoặc Maximum Product Subarray (phải theo dõi cả min vì hai số âm nhân ra dương).",
            relatedProblems: [
              "best-time-to-buy-sell-stock",
              "jump-game",
              "gas-station",
            ],
            relatedQaSlugs: [],
          },
          sources: [
            {
              label: "NeetCode — Maximum Subarray (Kadane)",
              url: "https://www.youtube.com/watch?v=5WZl3MMT0Eg",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode 53 — Maximum Subarray",
              url: "https://leetcode.com/problems/maximum-subarray/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VNOI Wiki — Tham lam (Greedy)",
              url: "https://wiki.vnoi.info/algo/greedy-new",
              type: "vn-blog",
              lang: "vi",
            },
          ],
        },
        {
          slug: "maximum-subarray-of-size-k",
          title: {
            vi: "Tổng Lớn Nhất Mảng Con Kích Thước K",
            en: "Maximum Subarray of Size K",
          },
          pattern: "sliding-window",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["shopee-vn"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho bạn một mảng số nguy\xean \`nums\` v\xe0 số nguy\xean \`k\`. T\xecm tổng lớn nhất của mảng con li\xean tiếp c\xf3 đ\xfang \`k\` phần tử.

V\xed dụ:
\`\`\`ts
nums = [2, 1, 5, 1, 3, 2], k = 3
output = 9  // mảng con [5, 1, 3] c\xf3 tổng 5+1+3 = 9

nums = [2, 3, 4, 1, 5], k = 2
output = 7  // mảng con [3, 4] c\xf3 tổng 3+4 = 7
\`\`\`

Đ\xe2y l\xe0 b\xe0i nhập m\xf4n cho kỹ thuật Cửa sổ trượt (Sliding Window) — cửa sổ k\xedch thước cố định di chuyển từ tr\xe1i sang phải.`,
            bruteForce: {
              code: `function maxSubarrayOfSizeK(nums: number[], k: number): number {
  let maxSum = -Infinity
  for (let i = 0; i <= nums.length - k; i++) {
    let windowSum = 0
    for (let j = i; j < i + k; j++) {
      windowSum += nums[j]
    }
    maxSum = Math.max(maxSum, windowSum)
  }
  return maxSum
}`,
              bigO: "O(n·k) time, O(1) space",
              why: "Với mỗi vị trí bắt đầu, ta cộng lại k phần tử từ đầu. Khi k lớn (gần n) thì gần O(n²). Cửa sổ trượt loại bỏ sự tính toán thừa này.",
            },
            optimal: {
              code: `function maxSubarrayOfSizeK(nums: number[], k: number): number {
  let windowSum = 0
  let maxSum = -Infinity
  let left = 0
  for (let right = 0; right < nums.length; right++) {
    windowSum += nums[right]          // mở rộng cửa sổ sang phải
    if (right >= k - 1) {             // cửa sổ đủ k phần tử
      maxSum = Math.max(maxSum, windowSum)
      windowSum -= nums[left]         // thu nhỏ từ tr\xe1i
      left++
    }
  }
  return maxSum
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Cách tối ưu dùng Cửa sổ trượt (Sliding Window) kích thước cố định k: mỗi bước cộng phần tử mới vào phải, trừ phần tử cũ ở trái. Không cộng lại từ đầu, mỗi phần tử chỉ xử lý đúng 1 lần.",
            },
            walkthrough: [
              {
                description:
                  "right=0: windowSum=2. Chưa đủ k=3 phần tử, bỏ qua.",
                codeLineHighlight: 5,
                state: { left: 0, right: 0, windowSum: 2, maxSum: -1 / 0 },
              },
              {
                description: "right=1: windowSum=2+1=3. Chưa đủ k=3.",
                codeLineHighlight: 5,
                state: { left: 0, right: 1, windowSum: 3, maxSum: -1 / 0 },
              },
              {
                description:
                  "right=2: windowSum=3+5=8. right>=k-1=2 → maxSum=8, trừ nums[0]=2, left=1. windowSum=6.",
                codeLineHighlight: 8,
                state: { left: 1, right: 2, windowSum: 6, maxSum: 8 },
              },
              {
                description:
                  "right=3: windowSum=6+1=7. maxSum=max(8,7)=8, trừ nums[1]=1, left=2. windowSum=6.",
                codeLineHighlight: 8,
                state: { left: 2, right: 3, windowSum: 6, maxSum: 8 },
              },
              {
                description:
                  "right=4: windowSum=6+3=9. maxSum=max(8,9)=9, trừ nums[2]=5, left=3. windowSum=4.",
                codeLineHighlight: 8,
                state: { left: 3, right: 4, windowSum: 4, maxSum: 9 },
              },
              {
                description:
                  "right=5: windowSum=4+2=6. maxSum=max(9,6)=9. Kết quả: 9.",
                codeLineHighlight: 8,
                state: { left: 4, right: 5, windowSum: 6, maxSum: 9 },
              },
            ],
            edgeCases: [
              "k bằng độ dài mảng — cả mảng là một cửa sổ duy nhất, trả về tổng toàn bộ mảng.",
              "k=1 — trả về phần tử lớn nhất trong mảng.",
              "Tất cả phần tử âm — vẫn chạy đúng vì maxSum khởi đầu từ -Infinity.",
              "k lớn hơn độ dài mảng — vòng lặp if (right >= k-1) không bao giờ được thực thi, maxSum không được cập nhật; cần validate k ≤ n trước.",
            ],
            vnNote:
              "Biến thể hay gặp: cửa sổ động (k không cố định) — tìm mảng con ngắn nhất có tổng ≥ target. Đó là dạng Sliding Window mở rộng khác.",
            relatedProblems: [
              "longest-substring-no-repeat",
              "permutation-in-string",
              "longest-repeating-character-replacement",
            ],
            relatedQaSlugs: [
              "13002-khi-nao-dung-sliding-window-phan-biet-fixed-size-va-variable-size",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "The Simple Engineer — Sliding Window Technique",
              url: "https://www.youtube.com/watch?v=MK-NZ4hN7rs",
              type: "video",
              lang: "en",
              note: "phút 0-10 giải thích fixed-size window",
            },
            {
              label: "GeeksforGeeks — Maximum Sum Subarray of size K",
              url: "https://www.geeksforgeeks.org/find-maximum-minimum-sum-subarray-size-k/",
              type: "article",
              lang: "en",
            },
            {
              label: "VisuAlgo — Array Sorting & Searching",
              url: "https://visualgo.net/en/sorting",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "meeting-rooms",
          title: { vi: "Dự Hết Các Cuộc Họp?", en: "Meeting Rooms" },
          pattern: "intervals",
          tracks: [],
          difficulty: "easy",
          companies: ["tiki"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho danh s\xe1ch c\xe1c cuộc họp \`intervals\`, mỗi cuộc l\xe0 \`[start, end]\`. Hỏi: một người c\xf3 thể dự *tất cả* c\xe1c cuộc họp kh\xf4ng (kh\xf4ng cuộc n\xe0o tr\xf9ng giờ)? Trả về \`true\`/\`false\`.

V\xed dụ:
\`\`\`ts
intervals = [[0, 30], [5, 10], [15, 20]]
output = false   // [5,10] đ\xe8 l\xean [0,30]
intervals = [[7, 10], [2, 4]]
output = true
\`\`\`

Cuộc họp chạm m\xe9p (\`[1,5]\` v\xe0 \`[5,8]\`) coi như KH\xd4NG tr\xf9ng — cuộc trước vừa xong th\xec cuộc sau bắt đầu.`,
            bruteForce: {
              code: `function canAttendMeetings(intervals: number[][]): boolean {
  for (let i = 0; i < intervals.length; i++) {
    for (let j = i + 1; j < intervals.length; j++) {
      const [s1, e1] = intervals[i]
      const [s2, e2] = intervals[j]
      if (s1 < e2 && s2 < e1) return false  // c\xf3 giao nhau
    }
  }
  return true
}`,
              bigO: "O(n²) time, O(1) space",
              why: "So từng cặp cuộc họp xem có đè nhau không. Đúng nhưng tốn — với n lớn thì n² phép so sánh là thừa, vì sau khi sắp xếp ta chỉ cần so cuộc liền kề.",
            },
            optimal: {
              code: `function canAttendMeetings(intervals: number[][]): boolean {
  intervals.sort((a, b) => a[0] - b[0])  // theo giờ bắt đầu tăng dần
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < intervals[i - 1][1]) {
      return false  // cuộc n\xe0y bắt đầu trước khi cuộc trước kết th\xfac
    }
  }
  return true
}`,
              bigO: "O(n log n) time, O(1) space",
              insight:
                "Sắp theo giờ bắt đầu, khi đó nếu có trùng giờ thì chắc chắn xảy ra giữa hai cuộc *liền kề* — không cần so mọi cặp. Chỉ cần kiểm tra: giờ bắt đầu của cuộc sau có sớm hơn giờ kết thúc của cuộc ngay trước không.",
            },
            walkthrough: [
              {
                description:
                  "Hình dung intervals = [[1,5], [6,8], [7,9]]. Sắp theo start (đã đúng thứ tự). Bắt đầu so từ i=1.",
                codeLineHighlight: 2,
                state: {
                  sorted: [
                    [1, 5],
                    [6, 8],
                    [7, 9],
                  ],
                },
              },
              {
                description:
                  "i=1: cuộc [6,8], start=6 < end cuộc trước [1,5] = 5? Không (6 ≥ 5) → chưa trùng, đi tiếp.",
                codeLineHighlight: 4,
                state: { i: 1, start: 6, prevEnd: 5, conflict: !1 },
              },
              {
                description:
                  "i=2: cuộc [7,9], start=7 < end cuộc trước [6,8] = 8? Có → trùng giờ, trả về false ngay.",
                codeLineHighlight: 5,
                state: { i: 2, start: 7, prevEnd: 8, conflict: !0, result: !1 },
              },
            ],
            edgeCases: [
              "Chạm mép `[1,5]`,`[5,8]`: dùng `<` (không phải `<=`) khi so start với prevEnd, nên 5 < 5 sai → coi là dự được, đúng yêu cầu.",
              "Danh sách rỗng hoặc đúng 1 cuộc → luôn true (không có gì để đè).",
              "Input chưa sắp theo thời gian — bắt buộc sort trước, nếu không thuật toán so cuộc liền kề sẽ sai.",
              "Nhiều cuộc cùng giờ bắt đầu ([2,4],[2,5]) → 2 < 4 → false.",
            ],
            vnNote:
              'Đây là bản dễ; bản nâng cao "Meeting Rooms II" hỏi *cần tối thiểu bao nhiêu phòng* — giải bằng min-heap theo giờ kết thúc, hoặc tách mảng start/end rồi quét. Người phỏng vấn hay hỏi nối tiếp ngay sau bài này.',
            relatedProblems: [
              "merge-intervals",
              "insert-interval",
              "non-overlapping-intervals",
            ],
            relatedQaSlugs: [],
          },
          sources: [
            {
              label: "NeetCode — Meeting Rooms",
              url: "https://www.youtube.com/watch?v=PaJxqZVPhbg",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode 252 — Meeting Rooms",
              url: "https://leetcode.com/problems/meeting-rooms/",
              type: "docs",
              lang: "en",
              note: "LeetCode Premium",
            },
            {
              label: "VNOI Wiki — Thuật toán sắp xếp",
              url: "https://wiki.vnoi.info/algo/basic/sorting",
              type: "vn-blog",
              lang: "vi",
            },
          ],
        },
        {
          slug: "merge-intervals",
          title: { vi: "Gộp Các Khoảng", en: "Merge Intervals" },
          pattern: "intervals",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng", "shopee-vn"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho danh s\xe1ch c\xe1c khoảng (intervals) \`intervals[i] = [start, end]\`. Gộp mọi khoảng chồng nhau v\xe0 trả về danh s\xe1ch c\xe1c khoảng kh\xf4ng c\xf2n chồng.

\`\`\`ts
intervals = [[1,3],[2,6],[8,10],[15,18]]
output    = [[1,6],[8,10],[15,18]]
// [1,3] v\xe0 [2,6] chồng nhau (2 <= 3) → gộp th\xe0nh [1,6]
\`\`\`

\xdd ch\xednh: sắp xếp theo điểm bắt đầu trước. Khi đ\xe3 sắp xếp, một khoảng chỉ c\xf3 thể chồng với khoảng vừa th\xeam v\xe0o kết quả — n\xean chỉ cần so với phần tử cuối, kh\xf4ng phải mọi cặp.`,
            bruteForce: {
              code: `function mergeNaive(intervals: number[][]): number[][] {
  const used = new Array(intervals.length).fill(false)
  const result: number[][] = []
  for (let i = 0; i < intervals.length; i++) {
    if (used[i]) continue
    let [start, end] = intervals[i]
    let changed = true
    while (changed) {           // qu\xe9t lại to\xe0n bộ t\xecm khoảng chồng để gộp
      changed = false
      for (let j = 0; j < intervals.length; j++) {
        if (used[j] || j === i) continue
        const [s, e] = intervals[j]
        if (s <= end && start <= e) {
          start = Math.min(start, s); end = Math.max(end, e)
          used[j] = true; changed = true
        }
      }
    }
    result.push([start, end])
  }
  return result
}`,
              bigO: "O(n²) time trở lên",
              why: "Không sắp xếp nên mỗi khoảng phải so với mọi khoảng khác, lặp lại nhiều lần. Sắp xếp trước đưa bài về một lần quét, tổng O(n log n).",
            },
            optimal: {
              code: `function merge(intervals: number[][]): number[][] {
  if (intervals.length === 0) return []
  intervals.sort((a, b) => a[0] - b[0])  // sắp xếp theo điểm bắt đầu

  const result: number[][] = [intervals[0]]
  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i]
    const last = result[result.length - 1]
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end)  // chồng nhau → mở rộng end
    } else {
      result.push([start, end])         // kh\xf4ng chồng → khoảng mới
    }
  }
  return result
}`,
              bigO: "O(n log n) time (do sắp xếp), O(n) space",
              insight:
                "Cách tối ưu: sau khi sắp xếp mảng khoảng theo start, quét một lần. Khoảng hiện tại chồng khoảng cuối trong kết quả khi `start <= last.end` → khi đó nới rộng end của khoảng cuối thành max của hai end. Nếu không chồng, mở một khoảng mới. Chi phí gần như nằm hết ở bước sắp xếp.",
            },
            walkthrough: [
              {
                description:
                  "Sắp xếp theo start (đã sẵn). result khởi tạo = [[1,3]].",
                codeLineHighlight: 4,
                state: { result: [[1, 3]] },
              },
              {
                description:
                  "i=1 [2,6]: start=2 <= last.end=3 → chồng. last.end=max(3,6)=6. result=[[1,6]].",
                codeLineHighlight: 9,
                state: { current: [2, 6], result: [[1, 6]] },
              },
              {
                description:
                  "i=2 [8,10]: start=8 > last.end=6 → không chồng → push. result=[[1,6],[8,10]].",
                codeLineHighlight: 11,
                state: {
                  current: [8, 10],
                  result: [
                    [1, 6],
                    [8, 10],
                  ],
                },
              },
              {
                description:
                  "i=3 [15,18]: start=15 > 10 → push. result=[[1,6],[8,10],[15,18]].",
                codeLineHighlight: 11,
                state: {
                  current: [15, 18],
                  result: [
                    [1, 6],
                    [8, 10],
                    [15, 18],
                  ],
                },
              },
            ],
            edgeCases: [
              "Danh sách rỗng → trả về [].",
              "Một khoảng duy nhất → trả về chính nó.",
              "Khoảng lồng hẳn vào khoảng khác [1,10] và [2,3] → gộp thành [1,10] (lấy max end).",
              "Hai khoảng chạm biên [1,4] và [4,5] → vẫn gộp vì 4 <= 4 → [1,5].",
            ],
            vnNote:
              'Cùng họ với bài "số phòng họp tối thiểu" (Meeting Rooms II): sắp xếp rồi dùng Heap theo end để đếm khoảng chồng cùng lúc. Nắm Merge Intervals là nền cho cả nhóm bài lịch/khoảng.',
            relatedProblems: ["insert-interval", "merge-two-sorted-lists"],
            relatedQaSlugs: [
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Thuật toán sắp xếp",
              url: "https://wiki.vnoi.info/algo/basic/sorting",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Merge Intervals",
              url: "https://www.youtube.com/watch?v=44H3cEC2fFM",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Merge Intervals #56",
              url: "https://leetcode.com/problems/merge-intervals/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Sorting",
              url: "https://visualgo.net/en/sorting",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "merge-two-sorted-lists",
          title: {
            vi: "Gộp Hai Danh Sách Đã Sắp Xếp",
            en: "Merge Two Sorted Lists",
          },
          pattern: "linked-list",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["momo", "tiki"],
          estimatedMinutes: 20,
          premium: !1,
          sections: {
            intro: `Cho \`head\` của hai danh s\xe1ch li\xean kết (linked list) đều đ\xe3 sắp xếp tăng dần. Gộp ch\xfang th\xe0nh một danh s\xe1ch sắp xếp duy nhất bằng c\xe1ch nối lại c\xe1c node c\xf3 sẵn, trả về head mới.

\`\`\`ts
// l1: 1 → 2 → 4
// l2: 1 → 3 → 4
// kết quả: 1 → 1 → 2 → 3 → 4 → 4
\`\`\`

V\xec hai danh s\xe1ch đ\xe3 sắp xếp, ta chỉ cần so đầu hai danh s\xe1ch v\xe0 lần lượt lấy node nhỏ hơn — y hệt bước "merge" trong merge sort. Một node giả (dummy) ở đầu gi\xfap tr\xe1nh xử l\xfd ri\xeang phần tử đầu ti\xean.`,
            bruteForce: {
              code: `function mergeNaive(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const vals: number[] = []
  for (let n = l1; n; n = n.next) vals.push(n.val)
  for (let n = l2; n; n = n.next) vals.push(n.val)

  vals.sort((a, b) => a - b)  // sắp xếp lại d\xf9 2 danh s\xe1ch đ\xe3 sắp xếp sẵn
  const dummy = new ListNode(0)
  let tail = dummy
  for (const v of vals) { tail.next = new ListNode(v); tail = tail.next }
  return dummy.next
}`,
              bigO: "O((n+m) log(n+m)) time, O(n+m) space",
              why: "Cách này gom hết giá trị rồi sort lại — phí công vì hai danh sách vốn đã sắp xếp. Tận dụng điều đó bằng hai con trỏ thì chỉ mất O(n+m).",
            },
            optimal: {
              code: `function mergeTwoLists(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)  // node giả để gắn kết quả
  let tail = dummy

  while (l1 && l2) {
    if (l1.val <= l2.val) {
      tail.next = l1
      l1 = l1.next
    } else {
      tail.next = l2
      l2 = l2.next
    }
    tail = tail.next
  }

  tail.next = l1 ?? l2  // nối phần c\xf2n lại (một trong hai đ\xe3 hết)
  return dummy.next
}`,
              bigO: "O(n + m) time, O(1) space",
              insight:
                "Cách tối ưu dùng hai con trỏ chạy đầu hai danh sách; mỗi bước nối node nhỏ hơn vào đuôi kết quả rồi tiến con trỏ đó. Dùng `<=` để giữ thứ tự ổn định khi bằng nhau. Khi một danh sách hết, nối thẳng phần còn lại vì nó đã sắp xếp. Không tạo node mới nên bộ nhớ phụ O(1).",
            },
            walkthrough: [
              {
                description:
                  "l1=1, l2=1. 1<=1 → nối l1(1) vào đuôi; l1=2; tail=node(1).",
                codeLineHighlight: 6,
                state: { picked: "l1=1", l1: 2, l2: 1, out: "1" },
              },
              {
                description:
                  "l1=2, l2=1. 2>1 → nối l2(1); l2=3; tail tiến. out: 1→1.",
                codeLineHighlight: 9,
                state: { picked: "l2=1", l1: 2, l2: 3, out: "1→1" },
              },
              {
                description: "l1=2, l2=3. 2<=3 → nối l1(2); l1=4. out: 1→1→2.",
                codeLineHighlight: 6,
                state: { picked: "l1=2", l1: 4, l2: 3, out: "1→1→2" },
              },
              {
                description: "l1=4, l2=3. 4>3 → nối l2(3); l2=4. out: 1→1→2→3.",
                codeLineHighlight: 9,
                state: { picked: "l2=3", l1: 4, l2: 4, out: "1→1→2→3" },
              },
              {
                description:
                  "l1=4, l2=4. 4<=4 → nối l1(4); l1=null → dừng. Nối phần còn lại l2(4). out: 1→1→2→3→4→4.",
                codeLineHighlight: 15,
                state: { out: "1→1→2→3→4→4" },
              },
            ],
            edgeCases: [
              "Cả hai danh sách rỗng → dummy.next = null → trả về null.",
              "Một danh sách rỗng → vòng lặp không chạy, nối thẳng danh sách còn lại.",
              "Mọi phần tử l1 nhỏ hơn l2 → l1 cạn trước, phần đuôi là toàn bộ l2.",
              "Giá trị trùng nhau giữa hai danh sách → dùng <= để giữ thứ tự ổn định.",
            ],
            vnNote:
              "Mở rộng kinh điển: gộp k danh sách đã sắp xếp (Merge k Sorted Lists) — dùng Heap lấy node nhỏ nhất, hoặc chia để trị gộp từng cặp, đạt O(N log k).",
            relatedProblems: ["reverse-linked-list", "merge-intervals"],
            relatedQaSlugs: [
              "13003-khi-nao-dung-two-pointer-thay-vi-hash-map-cho-bai-tim-cap",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Mảng và danh sách liên kết",
              url: "https://wiki.vnoi.info/algo/data-structures/array-vs-linked-lists",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Merge Two Sorted Lists",
              url: "https://www.youtube.com/watch?v=XIdigk956u0",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Merge Two Sorted Lists #21",
              url: "https://leetcode.com/problems/merge-two-sorted-lists/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Linked List",
              url: "https://visualgo.net/en/list",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "min-stack",
          title: { vi: "Ngăn Xếp Có getMin", en: "Min Stack" },
          pattern: "stack",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["tiki", "shopee-vn"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Thiết kế một ngăn xếp (stack) hỗ trợ 4 thao t\xe1c, tất cả phải chạy O(1): \`push(val)\`, \`pop()\`, \`top()\` (xem đỉnh) v\xe0 \`getMin()\` (lấy phần tử nhỏ nhất đang c\xf3).

\`\`\`ts
push(-2); push(0); push(-3)
getMin()  // -3
pop()
top()     // 0
getMin()  // -2
\`\`\`

Thử th\xe1ch nằm ở \`getMin()\` O(1): kh\xf4ng được qu\xe9t lại to\xe0n bộ mỗi lần hỏi. Mẹo l\xe0 nhớ sẵn gi\xe1 trị nhỏ nhất tại từng tầng của ngăn xếp.`,
            bruteForce: {
              code: `class MinStackNaive {
  private stack: number[] = []
  push(val: number) { this.stack.push(val) }
  pop() { this.stack.pop() }
  top() { return this.stack[this.stack.length - 1] }
  getMin() {
    // Qu\xe9t to\xe0n bộ ngăn xếp mỗi lần gọi
    return Math.min(...this.stack)
  }
}`,
              bigO: "getMin O(n) mỗi lần gọi, các thao tác khác O(1)",
              why: "push/pop/top thì nhanh, nhưng getMin phải duyệt lại toàn bộ phần tử mỗi lần → O(n). Đề yêu cầu O(1) nên cách này không đạt.",
            },
            optimal: {
              code: `class MinStack {
  private stack: number[] = []
  private mins: number[] = []  // mins[i] = min của stack t\xednh tới tầng i

  push(val: number): void {
    this.stack.push(val)
    const min = this.mins.length ? Math.min(val, this.mins[this.mins.length - 1]) : val
    this.mins.push(min)
  }

  pop(): void {
    this.stack.pop()
    this.mins.pop()
  }

  top(): number {
    return this.stack[this.stack.length - 1]
  }

  getMin(): number {
    return this.mins[this.mins.length - 1]
  }
}`,
              bigO: "Tất cả thao tác O(1) time, O(n) space",
              insight:
                "Cách tối ưu dùng ngăn xếp phụ `mins` chạy song song: `mins[i]` là giá trị nhỏ nhất trong `stack` từ đáy tới tầng i. Khi push, min mới = min(val, đỉnh mins cũ). Khi pop, bỏ đỉnh cả hai ngăn xếp. getMin chỉ cần đọc đỉnh `mins` → O(1). Đổi O(n) bộ nhớ lấy tốc độ.",
            },
            walkthrough: [
              {
                description:
                  "push(-2): stack=[-2]. mins rỗng → min=-2. mins=[-2].",
                codeLineHighlight: 7,
                state: { stack: [-2], mins: [-2] },
              },
              {
                description:
                  "push(0): min(0, -2)=-2. stack=[-2,0], mins=[-2,-2].",
                codeLineHighlight: 7,
                state: { stack: [-2, 0], mins: [-2, -2] },
              },
              {
                description:
                  "push(-3): min(-3, -2)=-3. stack=[-2,0,-3], mins=[-2,-2,-3].",
                codeLineHighlight: 7,
                state: { stack: [-2, 0, -3], mins: [-2, -2, -3] },
              },
              {
                description: "getMin(): đọc đỉnh mins = -3.",
                codeLineHighlight: 20,
                state: { result: -3 },
              },
              {
                description:
                  "pop(): bỏ đỉnh cả hai. stack=[-2,0], mins=[-2,-2]. top()=0, getMin()=-2.",
                codeLineHighlight: 12,
                state: { stack: [-2, 0], mins: [-2, -2], top: 0, min: -2 },
              },
            ],
            edgeCases: [
              "Gọi pop()/top()/getMin() khi ngăn xếp rỗng — đề thường đảm bảo gọi hợp lệ; nếu không, phải tự chặn.",
              "Push nhiều giá trị trùng nhau bằng min hiện tại — vì lưu min ở từng tầng nên pop vẫn trả min đúng.",
              "Toàn số âm hoặc toàn số dương — công thức min(val, đỉnh cũ) vẫn đúng.",
              "Push rồi pop hết — hai ngăn xếp luôn cùng độ dài nên không lệch.",
            ],
            vnNote:
              "Biến thể: getMax thay vì getMin (đổi Math.min thành Math.max). Cách tiết kiệm bộ nhớ hơn: chỉ push vào mins khi val nhỏ hơn hoặc bằng min hiện tại, lúc pop thì so sánh trước khi bỏ đỉnh mins.",
            relatedProblems: ["valid-parentheses"],
            relatedQaSlugs: [
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Stack (ngăn xếp)",
              url: "https://wiki.vnoi.info/algo/data-structures/Stack",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Design Min Stack",
              url: "https://www.youtube.com/watch?v=qkLl7nAwDPo",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Min Stack #155",
              url: "https://leetcode.com/problems/min-stack/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "non-overlapping-intervals",
          title: {
            vi: "Bỏ Ít Khoảng Nhất Cho Hết Chồng Lấn",
            en: "Non-overlapping Intervals",
          },
          pattern: "intervals",
          tracks: [],
          difficulty: "medium",
          companies: ["vng"],
          estimatedMinutes: 22,
          premium: !1,
          sections: {
            intro: `Cho danh s\xe1ch \`intervals\`, mỗi khoảng l\xe0 \`[start, end]\`. Trả về số khoảng *\xedt nhất* phải bỏ đi để c\xe1c khoảng c\xf2n lại kh\xf4ng chồng lấn nhau.

V\xed dụ:
\`\`\`ts
intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]
// bỏ [1, 3] l\xe0 đủ → c\xf2n [1,2],[2,3],[3,4] kh\xf4ng chồng nhau
output = 1
\`\`\`

Hai khoảng chạm nhau ở m\xe9p (\`[1,2]\` v\xe0 \`[2,3]\`) KH\xd4NG t\xednh l\xe0 chồng lấn.`,
            optimal: {
              code: `function eraseOverlapIntervals(intervals: number[][]): number {
  intervals.sort((a, b) => a[1] - b[1])  // theo điểm KẾT TH\xdaC tăng dần
  let prevEnd = -Infinity
  let removed = 0
  for (const [start, end] of intervals) {
    if (start >= prevEnd) {
      prevEnd = end       // kh\xf4ng chồng → giữ khoảng n\xe0y
    } else {
      removed++           // chồng lấn → bỏ (khoảng kết th\xfac muộn hơn)
    }
  }
  return removed
}`,
              bigO: "O(n log n) time, O(1) space",
              insight:
                'Mẹo tham lam: sắp theo điểm KẾT THÚC, luôn giữ khoảng kết thúc sớm nhất vì nó "chừa chỗ" nhiều nhất cho các khoảng sau. Khi gặp khoảng bắt đầu trước `prevEnd` (chồng lấn), bỏ chính nó đi — vì nó kết thúc muộn hơn (do đã sắp theo end) nên giữ lại chỉ thiệt.',
            },
            walkthrough: [
              {
                description:
                  "Sắp theo điểm kết thúc tăng dần: [[1,2], [1,3], [2,3], [3,4]]. Khởi tạo prevEnd = −∞, removed = 0.",
                codeLineHighlight: 2,
                state: {
                  sorted: [
                    [1, 2],
                    [1, 3],
                    [2, 3],
                    [3, 4],
                  ],
                  prevEnd: "-∞",
                  removed: 0,
                },
              },
              {
                description:
                  "[1,2]: start=1 ≥ prevEnd(−∞) → giữ, cập nhật prevEnd = 2.",
                codeLineHighlight: 7,
                state: { interval: [1, 2], prevEnd: 2, removed: 0 },
              },
              {
                description:
                  "[1,3]: start=1 ≥ prevEnd(2)? Không → chồng lấn, bỏ nó. removed = 1. prevEnd giữ nguyên 2.",
                codeLineHighlight: 9,
                state: { interval: [1, 3], prevEnd: 2, removed: 1 },
              },
              {
                description:
                  "[2,3]: 2 ≥ 2 → giữ, prevEnd = 3. [3,4]: 3 ≥ 3 → giữ, prevEnd = 4. Kết thúc: removed = 1.",
                codeLineHighlight: 7,
                state: { lastKept: [3, 4], prevEnd: 4, removed: 1 },
              },
            ],
            edgeCases: [
              "Khoảng chạm mép `[1,2]` và `[2,3]`: dùng `start >= prevEnd` (dấu ≥) để coi là KHÔNG chồng — nếu dùng `>` sẽ bỏ nhầm.",
              "Mọi khoảng giống hệt nhau ([[1,2],[1,2],[1,2]]) → giữ 1, bỏ n−1.",
              "Danh sách rỗng hoặc 1 khoảng → trả 0.",
              "Sắp theo START thay vì END là cái bẫy kinh điển: với [[1,100],[2,3],[3,4]] sắp theo start sẽ giữ [1,100] và bỏ 2 khoảng nhỏ — sai. Phải sắp theo end.",
            ],
            vnNote:
              'Bài này là "anh em sinh đôi" với bài xếp lịch hoạt động (activity selection): "bỏ ít nhất để hết chồng" tương đương "giữ nhiều nhất khoảng không chồng" = n − removed. Nhận ra mối liên hệ này thì giải thích cho người phỏng vấn rất gọn.',
            relatedProblems: [
              "merge-intervals",
              "insert-interval",
              "meeting-rooms",
            ],
            relatedQaSlugs: [],
          },
          sources: [
            {
              label: "NeetCode — Non-Overlapping Intervals",
              url: "https://www.youtube.com/watch?v=nONCGxWoUfM",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode 435 — Non-overlapping Intervals",
              url: "https://leetcode.com/problems/non-overlapping-intervals/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VNOI Wiki — Tham lam (Greedy)",
              url: "https://wiki.vnoi.info/algo/greedy-new",
              type: "vn-blog",
              lang: "vi",
            },
          ],
        },
        {
          slug: "number-of-connected-components",
          title: {
            vi: "Đếm Thành Phần Liên Thông",
            en: "Number of Connected Components",
          },
          pattern: "dfs",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["momo"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho đồ thị v\xf4 hướng với \`n\` n\xfat (đ\xe1nh số 0 đến n-1) v\xe0 danh s\xe1ch cạnh \`edges\`. Đếm số th\xe0nh phần li\xean th\xf4ng trong đồ thị.

V\xed dụ:
\`\`\`ts
n = 5, edges = [[0,1],[1,2],[3,4]]
output = 2
// Th\xe0nh phần 1: {0,1,2} — li\xean th\xf4ng nhau
// Th\xe0nh phần 2: {3,4}   — li\xean th\xf4ng nhau
// N\xfat c\xf4 lập cũng l\xe0 1 th\xe0nh phần ri\xeang

n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]
output = 1  // to\xe0n bộ đồ thị li\xean th\xf4ng
\`\`\`

Mỗi lần DFS từ n\xfat chưa thăm sẽ "ăn" hết 1 th\xe0nh phần li\xean th\xf4ng — đếm số lần gọi DFS = số th\xe0nh phần.`,
            bruteForce: {
              code: `// Union-Find đơn giản — trực quan cho b\xe0i n\xe0y
function countComponentsUF(n: number, edges: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i)

  function find(x: number): number {
    if (parent[x] !== x) parent[x] = find(parent[x])
    return parent[x]
  }

  function union(x: number, y: number): boolean {
    const px = find(x), py = find(y)
    if (px === py) return false
    parent[px] = py
    return true
  }

  let components = n
  for (const [a, b] of edges) {
    if (union(a, b)) components--
  }
  return components
}`,
              bigO: "O(E × α(n)) time ≈ O(E) — α là hàm Ackermann ngược, gần như O(1)",
              why: "Union-Find rất hiệu quả cho bài này nhưng cần nhớ thêm pattern. DFS với mảng visited đơn giản hơn trong phỏng vấn và cũng đạt O(V+E).",
            },
            optimal: {
              code: `function countComponents(n: number, edges: number[][]): number {
  // X\xe2y danh s\xe1ch kề (adjacency list) cho đồ thị v\xf4 hướng
  const adj: number[][] = Array.from({ length: n }, () => [])
  for (const [a, b] of edges) {
    adj[a].push(b)
    adj[b].push(a)  // v\xf4 hướng: th\xeam cả 2 chiều
  }

  const visited = new Set<number>()
  let components = 0

  function dfs(node: number) {
    visited.add(node)
    for (const neighbor of adj[node]) {
      if (!visited.has(neighbor)) {
        dfs(neighbor)
      }
    }
  }

  for (let i = 0; i < n; i++) {
    if (!visited.has(i)) {
      components++
      dfs(i)  // DFS "ăn" to\xe0n bộ th\xe0nh phần li\xean th\xf4ng
    }
  }
  return components
}`,
              bigO: "O(V + E) time, O(V + E) space — duyệt mọi nút và cạnh đúng 1 lần",
              insight:
                "Mỗi lần gọi DFS từ nút chưa thăm khám phá toàn bộ 1 thành phần liên thông, đánh dấu tất cả nút trong đó là visited. Nút nào đã thăm sẽ không kích hoạt thêm lần DFS nào. Đây là giải pháp tối ưu — không thể tốt hơn O(V+E) vì phải đọc toàn bộ đồ thị.",
            },
            walkthrough: [
              {
                description:
                  "n=5, edges=[[0,1],[1,2],[3,4]]. Xây adj: 0:[1], 1:[0,2], 2:[1], 3:[4], 4:[3]. components=0, visited={}.",
                codeLineHighlight: 2,
                state: { adj: { 0: [1], 1: [0, 2], 2: [1], 3: [4], 4: [3] } },
              },
              {
                description:
                  "i=0: chưa visited. components=1. dfs(0): visited={0}. Gọi dfs(1): visited={0,1}. Gọi dfs(2): visited={0,1,2}. adj[2]=[1], 1 đã visited → dừng. Quay về.",
                codeLineHighlight: 20,
                state: { components: 1, visited: [0, 1, 2] },
              },
              {
                description:
                  "i=1,2: đã visited → bỏ qua. i=3: chưa visited. components=2. dfs(3): visited={0,1,2,3}. Gọi dfs(4): visited={0,1,2,3,4}.",
                codeLineHighlight: 20,
                state: { components: 2, visited: [0, 1, 2, 3, 4] },
              },
              {
                description:
                  "i=4: đã visited → bỏ qua. Vòng for kết thúc. Trả về components=2.",
                codeLineHighlight: 25,
                state: { output: 2 },
              },
            ],
            edgeCases: [
              "edges rỗng: mọi nút cô lập → n thành phần.",
              "n=1, edges=[]: 1 thành phần.",
              "Đồ thị đầy đủ (mọi nút nối nhau): 1 thành phần.",
              "n=0: trả về 0 (vòng for không chạy).",
              "Self-loop: [0,0] — adj[0] chứa 0, nhưng 0 đã visited khi xét → không ảnh hưởng kết quả.",
            ],
            vnNote:
              'Biến thể phổ biến: "Max Area Component" (tính kích thước thành phần lớn nhất), "Redundant Connection" (tìm cạnh tạo chu trình — dùng Union-Find). Pattern DFS/BFS đếm thành phần liên thông xuất hiện trong nhiều bài graph medium.',
            relatedProblems: [
              "number-of-islands",
              "course-schedule",
              "clone-graph",
            ],
            relatedQaSlugs: [
              "13005-khi-nao-dung-bfs-khi-nao-dfs",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label:
                "NeetCode — Number of Connected Components in Undirected Graph",
              url: "https://www.youtube.com/watch?v=8f1XPm4WOUc",
              type: "video",
              lang: "en",
              note: "phút 0-10",
            },
            {
              label: "LeetCode — Number of Connected Components #323",
              url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Union-Find / DFS trên đồ thị",
              url: "https://visualgo.net/en/ufds",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "number-of-islands",
          title: { vi: "Đếm Số Đảo", en: "Number of Islands" },
          pattern: "bfs",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng", "shopee-vn"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho lưới 2D \`grid\` gồm c\xe1c k\xfd tự '1' (đất) v\xe0 '0' (nước). Đảo l\xe0 tập hợp c\xe1c \xf4 '1' liền kề nhau theo 4 hướng (tr\xean, dưới, tr\xe1i, phải). Lưới được bao quanh bởi nước ở tất cả c\xe1c cạnh. Đếm số đảo trong lưới.

V\xed dụ:
\`\`\`ts
grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
output = 1  // to\xe0n bộ v\xf9ng đất li\xean th\xf4ng l\xe0 1 đảo

grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
output = 3  // 3 v\xf9ng đất kh\xf4ng li\xean th\xf4ng nhau
\`\`\``,
            optimal: {
              code: `function numIslands(grid: string[][]): number {
  const rows = grid.length
  const cols = grid[0].length
  let count = 0

  function bfs(r: number, c: number) {
    const queue: [number, number][] = [[r, c]]
    grid[r][c] = '0'  // đ\xe1nh dấu đ\xe3 thăm bằng c\xe1ch x\xf3a đất

    while (queue.length > 0) {
      const [row, col] = queue.shift()!
      const dirs = [[1,0],[-1,0],[0,1],[0,-1]]
      for (const [dr, dc] of dirs) {
        const nr = row + dr
        const nc = col + dc
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === '1') {
          grid[nr][nc] = '0'  // mark visited trước khi push để tr\xe1nh duplicate
          queue.push([nr, nc])
        }
      }
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++
        bfs(r, c)  // BFS "ăn" to\xe0n bộ đảo, chuyển '1' → '0'
      }
    }
  }
  return count
}`,
              bigO: "O(m×n) time, O(min(m,n)) space — queue tối đa chứa một đường chéo",
              insight:
                "BFS từ mỗi ô đất chưa thăm, mark toàn bộ đảo thành \"đã thăm\" (chuyển '1'→'0'). Mỗi ô chỉ được xử lý đúng một lần → tổng O(m×n) dù có nhiều lần gọi bfs. Đây là giải pháp tối ưu, không thể làm tốt hơn về time complexity.",
            },
            walkthrough: [
              {
                description:
                  'Lưới 4x5 ví dụ 2. r=0,c=0: grid[0][0]="1" → count=1. Gọi bfs(0,0).',
                codeLineHighlight: 22,
                state: { count: 1, currentCell: [0, 0] },
              },
              {
                description:
                  'bfs(0,0): queue=[[0,0]], đánh dấu [0,0]="0". Xử lý [0,0], duyệt 4 hướng theo thứ tự dirs=[[1,0],[-1,0],[0,1],[0,-1]] → thêm [1,0] (xuống) rồi [0,1] (phải). queue=[[1,0],[0,1]].',
                codeLineHighlight: 6,
                state: {
                  queue: [
                    [1, 0],
                    [0, 1],
                  ],
                  marked: "(0,0)→0",
                },
              },
              {
                description:
                  "Xử lý [1,0] trước (đầu queue): thêm [1,1]. Rồi xử lý [0,1]: [1,1] đã bị mark khi [1,0] thêm → không push lại (mark trước push tránh trùng).",
                codeLineHighlight: 13,
                state: { queue: [[1, 1]], note: "mark trước push tránh dup" },
              },
              {
                description:
                  "BFS kết thúc khi queue rỗng. Toàn bộ vùng đất trái trên đã xóa. count=1.",
                codeLineHighlight: 8,
                state: { count: 1, markedCells: "(0,0),(0,1),(1,0),(1,1)" },
              },
              {
                description:
                  'Tiếp tục vòng for: r=2,c=2: grid[2][2]="1" → count=2. r=3,c=3: grid[3][3]="1" → count=3. r=3,c=4: đã xóa → bỏ qua. Trả về 3.',
                codeLineHighlight: 22,
                state: { output: 3 },
              },
            ],
            edgeCases: [
              'Lưới toàn nước "0": vòng for không gọi bfs lần nào, trả về 0.',
              'Lưới toàn đất "1": 1 đảo lớn liên thông toàn bộ, trả về 1.',
              'Lưới 1x1 = "1": trả về 1. Lưới 1x1 = "0": trả về 0.',
              "Đảo hình xoắn ốc hoặc chữ C: BFS vẫn liên thông đúng vì duyệt 4 hướng.",
              'Cẩn thận mutation: bài này chỉnh sửa grid gốc (chuyển "1"→"0"). Nếu không được phép sửa grid, dùng Set riêng để mark visited.',
            ],
            vnNote:
              'Biến thể hay gặp: "đếm diện tích đảo lớn nhất" (Max Area of Island), "số lần flood fill cần thiết để xóa tất cả đảo". Mở rộng: "đếm số thành phần liên thông trong graph tổng quát" — cùng BFS nhưng dùng danh sách kề thay vì lưới. BFS theo tầng trên lưới cũng tương tự duyệt cây theo mức (level-order traversal).',
            relatedProblems: ["binary-tree-level-order-traversal"],
            relatedQaSlugs: [
              "13005-khi-nao-dung-bfs-khi-nao-dfs",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Number of Islands (BFS + DFS)",
              url: "https://www.youtube.com/watch?v=pV2kpPD66nE",
              type: "video",
              lang: "en",
              note: "phút 0-12",
            },
            {
              label: "LeetCode — Number of Islands #200",
              url: "https://leetcode.com/problems/number-of-islands/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — BFS/DFS trên đồ thị",
              url: "https://visualgo.net/en/dfsbfs",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "permutation-in-string",
          title: { vi: "Hoán Vị Trong Chuỗi", en: "Permutation in String" },
          pattern: "sliding-window",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["shopee-vn"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho hai chuỗi \`s1\` v\xe0 \`s2\`. Trả về \`true\` nếu bất kỳ ho\xe1n vị n\xe0o của \`s1\` xuất hiện dưới dạng chuỗi con li\xean tục trong \`s2\`.

V\xed dụ:
\`\`\`ts
s1 = "ab", s2 = "eidbaooo"
output = true   // "ba" l\xe0 ho\xe1n vị của "ab", xuất hiện tại s2[3..4]

s1 = "ab", s2 = "eidboaoo"
output = false  // kh\xf4ng c\xf3 ho\xe1n vị n\xe0o của "ab" trong s2
\`\`\`

Ho\xe1n vị nghĩa l\xe0: c\xf9ng bộ k\xfd tự, c\xf3 thể sắp xếp kh\xe1c thứ tự. B\xe0i chỉ x\xe9t chữ c\xe1i thường a-z.`,
            bruteForce: {
              code: `function checkInclusion(s1: string, s2: string): boolean {
  // Sinh tất cả ho\xe1n vị của s1 → kiểm tra từng c\xe1i c\xf3 trong s2 kh\xf4ng
  // Với |s1|=10 → 10! = 3.628.800 ho\xe1n vị — qu\xe1 chậm
  const sorted1 = s1.split('').sort().join('')
  for (let i = 0; i <= s2.length - s1.length; i++) {
    const window = s2.slice(i, i + s1.length).split('').sort().join('')
    if (window === sorted1) return true
  }
  return false
}`,
              bigO: "O(n · m log m) time, O(m) space — n=|s2|, m=|s1|",
              why: "Mỗi vị trí i phải sắp xếp chuỗi con độ dài m → O(m log m). Tổng cộng O(n · m log m). Cách này không tận dụng thông tin cửa sổ liền kề.",
            },
            optimal: {
              code: `function checkInclusion(s1: string, s2: string): boolean {
  if (s1.length > s2.length) return false
  const a = 'a'.charCodeAt(0)
  const need = new Array(26).fill(0)  // tần suất k\xfd tự của s1
  const win = new Array(26).fill(0)   // tần suất trong cửa sổ hiện tại
  for (const ch of s1) need[ch.charCodeAt(0) - a]++

  for (let i = 0; i < s2.length; i++) {
    // Mở rộng: th\xeam k\xfd tự b\xean phải v\xe0o cửa sổ
    win[s2.charCodeAt(i) - a]++
    // Thu hẹp: khi cửa sổ vượt k\xedch thước |s1|, bỏ k\xfd tự b\xean tr\xe1i
    if (i >= s1.length) {
      win[s2.charCodeAt(i - s1.length) - a]--
    }
    // Khi cửa sổ đủ k\xedch thước |s1|, so khớp tần suất
    if (i >= s1.length - 1 && sameFreq(need, win)) return true
  }
  return false
}

function sameFreq(a: number[], b: number[]): boolean {
  for (let i = 0; i < 26; i++) if (a[i] !== b[i]) return false
  return true
}`,
              bigO: "O(n) time, O(1) space — n=|s2|, hai mảng 26 phần tử cố định (so khớp mỗi bước tốn O(26) = hằng số)",
              insight:
                "Cửa sổ trượt (Sliding Window) kích thước cố định bằng |s1|. Một hoán vị chỉ khác thứ tự → chỉ cần tần suất ký tự khớp nhau, không cần so chuỗi. Mỗi bước cập nhật cửa sổ trong O(1) rồi so 2 mảng tần suất 26 phần tử (hằng số) → tổng O(n) — đây là cách tối ưu cho bài này.",
            },
            walkthrough: [
              {
                description:
                  's1="ab", s2="eidbaooo". need: a=1, b=1. Cửa sổ trượt kích thước 2.',
                codeLineHighlight: 5,
                state: { need: "a:1, b:1", windowSize: 2 },
              },
              {
                description:
                  'i=1: cửa sổ "ei" (e:1, i:1). So với need (a:1, b:1) → khác → chưa khớp.',
                codeLineHighlight: 16,
                state: { i: 1, window: "ei", match: !1 },
              },
              {
                description:
                  'i=2: thêm "d", bỏ "e" → cửa sổ "id" (i:1, d:1). Khác need → chưa khớp.',
                codeLineHighlight: 13,
                state: { i: 2, window: "id", match: !1 },
              },
              {
                description:
                  'i=3: thêm "b", bỏ "i" → cửa sổ "db" (d:1, b:1). Còn dư "d", thiếu "a" → chưa khớp.',
                codeLineHighlight: 13,
                state: { i: 3, window: "db", match: !1 },
              },
              {
                description:
                  'i=4: thêm "a", bỏ "d" → cửa sổ "ba" (a:1, b:1) === need → return true.',
                codeLineHighlight: 16,
                state: { i: 4, window: "ba", match: !0, result: !0 },
              },
            ],
            edgeCases: [
              "|s1| > |s2|: trả về false ngay vì không thể chứa hoán vị.",
              "s1 và s2 bằng nhau: cửa sổ đầu tiên = toàn bộ s2, matches=required → true.",
              's1 có ký tự lặp: s1="aab" — need[a]=2. Cần have[a] chính xác bằng 2, không hơn không kém.',
              "Không có hoán vị nào khớp: trả về false sau khi duyệt hết s2.",
              'Chuỗi rỗng s1="": theo quy ước LeetCode trả về true (chuỗi rỗng là con của mọi chuỗi) — cần kiểm tra điều này trong đề cụ thể.',
            ],
            vnNote:
              "Biến thể phổ biến: trả về chỉ số bắt đầu của tất cả hoán vị (Find All Anagrams in a String). Kỹ thuật hoàn toàn giống, chỉ thêm bước ghi nhận chỉ số.",
            relatedProblems: [
              "longest-substring-no-repeat",
              "longest-repeating-character-replacement",
            ],
            relatedQaSlugs: [
              "13002-khi-nao-dung-sliding-window-phan-biet-fixed-size-va-variable-size",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Permutation in String",
              url: "https://www.youtube.com/watch?v=UbyhOgBN834",
              type: "video",
              lang: "en",
              note: "phút 0-14",
            },
            {
              label: "LeetCode — Permutation in String #567",
              url: "https://leetcode.com/problems/permutation-in-string/",
              type: "docs",
              lang: "en",
            },
            {
              label: "GeeksforGeeks — Sliding Window technique",
              url: "https://www.geeksforgeeks.org/window-sliding-technique/",
              type: "article",
              lang: "en",
            },
          ],
        },
        {
          slug: "permutations",
          title: { vi: "Tất Cả Hoán Vị", en: "Permutations" },
          pattern: "backtracking",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["tiki"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho mảng c\xe1c số nguy\xean ph\xe2n biệt \`nums\`. Trả về tất cả ho\xe1n vị c\xf3 thể — mỗi phần tử xuất hiện đ\xfang 1 lần trong mỗi ho\xe1n vị.

V\xed dụ:
\`\`\`ts
nums = [1, 2, 3]
output = [
  [1,2,3], [1,3,2],
  [2,1,3], [2,3,1],
  [3,1,2], [3,2,1]
]
// n! = 3! = 6 ho\xe1n vị

nums = [0, 1]
output = [[0,1], [1,0]]
\`\`\`

Kh\xe1c subsets: mỗi phần tử được d\xf9ng đ\xfang 1 lần v\xe0 thứ tự quan trọng (permutation kh\xe1c combination). D\xf9ng mảng \`used\` để theo d\xf5i phần tử đ\xe3 d\xf9ng trong ho\xe1n vị hiện tại.`,
            bruteForce: {
              code: `// C\xe1ch ng\xe2y thơ: sinh mọi chuỗi độ d\xe0i n rồi lọc — O(n \xd7 n!) th\xeam overhead
// Thực tế kh\xf4ng khả thi; backtracking ch\xednh l\xe0 c\xe1ch hiệu quả nhất
// Demo: ho\xe1n vị bằng c\xe1ch ho\xe1n đổi vị tr\xed (in-place swap)
function permuteSwap(nums: number[]): number[][] {
  const result: number[][] = []

  function backtrack(start: number) {
    if (start === nums.length) {
      result.push([...nums])
      return
    }
    for (let i = start; i < nums.length; i++) {
      ;[nums[start], nums[i]] = [nums[i], nums[start]]  // swap
      backtrack(start + 1)
      ;[nums[start], nums[i]] = [nums[i], nums[start]]  // swap lại
    }
  }

  backtrack(0)
  return result
}`,
              bigO: "O(n × n!) time — n! hoán vị, mỗi cái tốn O(n) để copy",
              why: "Phiên bản swap cũng đạt O(n×n!) nhưng sửa mảng gốc (in-place). Phiên bản dùng mảng used tách biệt hơn, không sửa input — phù hợp hơn khi đề cấm sửa input.",
            },
            optimal: {
              code: `function permute(nums: number[]): number[][] {
  const result: number[][] = []
  const used = new Array(nums.length).fill(false)

  function backtrack(current: number[]) {
    if (current.length === nums.length) {
      result.push([...current])  // l\xe1 của c\xe2y đệ quy → ho\xe1n vị ho\xe0n chỉnh
      return
    }

    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue  // đ\xe3 d\xf9ng trong ho\xe1n vị hiện tại → bỏ qua

      used[i] = true
      current.push(nums[i])     // chọn nums[i]
      backtrack(current)
      current.pop()             // quay lui
      used[i] = false
    }
  }

  backtrack([])
  return result
}`,
              bigO: "O(n × n!) time, O(n) space — không tính output",
              insight:
                "Mảng `used` theo dõi phần tử nào đã nằm trong hoán vị đang xây. Quay lui (backtrack) reset lại `used[i]=false` và `current.pop()` để cây đệ quy thử nhánh tiếp. Chỉ thêm vào `result` tại lá (khi current.length===n), khác subsets thêm tại mọi node. Đây là cách tối ưu — không thể tránh O(n!) output.",
            },
            walkthrough: [
              {
                description: "nums=[1,2,3], used=[F,F,F], current=[].",
                codeLineHighlight: 3,
                state: { used: [!1, !1, !1], current: [] },
              },
              {
                description:
                  "i=0: used[0]=T, current=[1]. Đệ quy: i=1: used[1]=T, current=[1,2]. Đệ quy: i=2: current=[1,2,3] → push [1,2,3].",
                codeLineHighlight: 12,
                state: { result: [[1, 2, 3]], current: [1, 2] },
              },
              {
                description:
                  "Quay lui: pop 3, used[2]=F. i=2 (vòng trong cùng) kết thúc. Quay lui: pop 2, used[1]=F. i=2: current=[1,3] → push [1,3,2].",
                codeLineHighlight: 14,
                state: {
                  result: [
                    [1, 2, 3],
                    [1, 3, 2],
                  ],
                  current: [1],
                },
              },
              {
                description:
                  "Quay lui hoàn toàn về used=[F,F,F], current=[]. i=1: current=[2] → sinh [2,1,3],[2,3,1]. i=2: current=[3] → sinh [3,1,2],[3,2,1].",
                codeLineHighlight: 15,
                state: {
                  result: [
                    [1, 2, 3],
                    [1, 3, 2],
                    [2, 1, 3],
                    [2, 3, 1],
                    [3, 1, 2],
                    [3, 2, 1],
                  ],
                },
              },
            ],
            edgeCases: [
              "nums rỗng: backtrack([]) → current.length===0===nums.length → push [] → trả về [[]].",
              "nums có 1 phần tử: trả về [[nums[0]]].",
              "n=4: 4!=24 hoán vị — cây đệ quy sâu 4 lớp.",
              'Biến thể "Permutations II" (có phần tử trùng): thêm sort + skip khi nums[i]===nums[i-1] và !used[i-1] — loại hoán vị trùng.',
            ],
            vnNote:
              "Pattern `used` array + backtrack dùng cho nhiều bài liệt kê có ràng buộc, điển hình là N-Queens và Sudoku Solver — các bài hard kinh điển.",
            relatedProblems: ["subsets", "combination-sum"],
            relatedQaSlugs: [
              "13008-backtracking-khi-nao-dung-va-sao-phan-biet-voi-dp",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Permutations (Backtracking)",
              url: "https://www.youtube.com/watch?v=s7AvT7cGdSo",
              type: "video",
              lang: "en",
              note: "phút 0-14",
            },
            {
              label: "LeetCode — Permutations #46",
              url: "https://leetcode.com/problems/permutations/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Recursion visualization",
              url: "https://visualgo.net/en/recursion",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "reverse-linked-list",
          title: {
            vi: "Đảo Ngược Danh Sách Liên Kết",
            en: "Reverse Linked List",
          },
          pattern: "linked-list",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["fpt", "vng"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho \`head\` của một danh s\xe1ch li\xean kết (linked list) đơn. Đảo ngược thứ tự c\xe1c node v\xe0 trả về head mới.

\`\`\`ts
class ListNode {
  val: number
  next: ListNode | null
  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

// Input:  1 → 2 → 3 → null
// Output: 3 → 2 → 1 → null
\`\`\`

Mấu chốt: mỗi node hiện đang trỏ tới node sau, ta cần cho n\xf3 trỏ ngược lại node trước. Phải lưu \`next\` lại trước khi đổi, nếu kh\xf4ng sẽ mất phần c\xf2n lại của danh s\xe1ch.`,
            bruteForce: {
              code: `function reverseListExtraSpace(head: ListNode | null): ListNode | null {
  const vals: number[] = []
  for (let node = head; node; node = node.next) vals.push(node.val)

  // Ghi đ\xe8 gi\xe1 trị theo thứ tự đảo ngược
  let i = vals.length - 1
  for (let node = head; node; node = node.next) node.val = vals[i--]
  return head
}`,
              bigO: "O(n) time, O(n) space",
              why: "Cách này mượn một mảng phụ để chứa toàn bộ giá trị rồi ghi đè ngược lại. Tốn O(n) bộ nhớ thừa, trong khi chỉ cần đảo con trỏ tại chỗ là đủ.",
            },
            optimal: {
              code: `function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let curr = head

  while (curr) {
    const nextNode = curr.next  // lưu next TRƯỚC khi đổi li\xean kết
    curr.next = prev            // đảo con trỏ về ph\xeda trước
    prev = curr                 // tiến prev
    curr = nextNode             // tiến curr
  }

  return prev  // prev dừng ở node cuối — l\xe0 head mới
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Duyệt một lần, mỗi node đổi `next` từ trỏ-sau thành trỏ-trước. Ba biến `prev`, `curr`, `nextNode` đủ để không mất chuỗi. Vì chỉ đảo con trỏ chứ không tạo node mới nên bộ nhớ phụ O(1) — đây là cách tối ưu, tốt hơn cách dùng mảng.",
            },
            walkthrough: [
              {
                description: "Khởi tạo prev=null, curr=node(1).",
                codeLineHighlight: 2,
                state: { prev: null, curr: 1 },
              },
              {
                description:
                  "nextNode=2; 1.next=null; prev=1; curr=2. Chuỗi đảo: 1→null.",
                codeLineHighlight: 6,
                state: { prev: 1, curr: 2, reversed: "1→null" },
              },
              {
                description:
                  "nextNode=3; 2.next=1; prev=2; curr=3. Chuỗi đảo: 2→1→null.",
                codeLineHighlight: 6,
                state: { prev: 2, curr: 3, reversed: "2→1→null" },
              },
              {
                description:
                  "nextNode=null; 3.next=2; prev=3; curr=null. Chuỗi đảo: 3→2→1→null.",
                codeLineHighlight: 6,
                state: { prev: 3, curr: null, reversed: "3→2→1→null" },
              },
              {
                description:
                  "curr=null, dừng vòng lặp. Trả về prev=node(3) là head mới.",
                codeLineHighlight: 11,
                state: { result: 3 },
              },
            ],
            edgeCases: [
              "head = null (danh sách rỗng) → vòng lặp không chạy → trả về null.",
              "Một node duy nhất → next vốn là null → trả về chính node đó.",
              "Hai node 1→2 → sau khi đảo thành 2→1, đúng.",
              "Phải lưu next trước khi gán curr.next=prev, nếu không sẽ đứt chuỗi.",
            ],
            vnNote:
              "Biến thể hay hỏi: viết bản đệ quy (cùng O(n) time nhưng O(n) stack), hoặc đảo một đoạn con [m, n] thay vì cả danh sách. Ý tưởng đảo con trỏ vẫn giữ nguyên.",
            relatedProblems: ["merge-two-sorted-lists", "linked-list-cycle"],
            relatedQaSlugs: [
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Mảng và danh sách liên kết",
              url: "https://wiki.vnoi.info/algo/data-structures/array-vs-linked-lists",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Reverse Linked List (iterative + recursive)",
              url: "https://www.youtube.com/watch?v=G0_I-ZF0S38",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Reverse Linked List #206",
              url: "https://leetcode.com/problems/reverse-linked-list/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Linked List",
              url: "https://visualgo.net/en/list",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "search-in-rotated-sorted",
          title: {
            vi: "Tìm Kiếm Trong Mảng Xoay",
            en: "Search in Rotated Sorted Array",
          },
          pattern: "binary-search",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng", "shopee-vn"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho mảng số nguy\xean ph\xe2n biệt \`nums\` đ\xe3 sắp xếp tăng dần rồi xoay tại vị tr\xed b\xed mật, v\xe0 số nguy\xean \`target\`. Trả về chỉ số của \`target\` nếu t\xecm thấy, ngược lại trả về \`-1\`. Y\xeau cầu độ phức tạp O(log n).

V\xed dụ:
\`\`\`ts
nums = [4, 5, 6, 7, 0, 1, 2], target = 0
output = 4  // nums[4] = 0

nums = [4, 5, 6, 7, 0, 1, 2], target = 3
output = -1  // 3 kh\xf4ng c\xf3 trong mảng

nums = [1], target = 0
output = -1
\`\`\`

Mảng xoay c\xf3 nghĩa l\xe0: tồn tại k sao cho nums = [nums[k], ..., nums[n-1], nums[0], ..., nums[k-1]].`,
            bruteForce: {
              code: `function search(nums: number[], target: number): number {
  return nums.indexOf(target)  // O(n) tuyến t\xednh
}`,
              bigO: "O(n) time, O(1) space",
              why: "Duyệt tuần tự vi phạm yêu cầu O(log n). Cần khai thác tính chất: dù bị xoay, luôn có một nửa mảng còn nguyên thứ tự sắp xếp.",
            },
            optimal: {
              code: `function search(nums: number[], target: number): number {
  let left = 0
  let right = nums.length - 1

  while (left <= right) {
    const mid = (left + right) >>> 1
    if (nums[mid] === target) return mid

    // X\xe1c định nửa n\xe0o c\xf2n sắp xếp đ\xfang
    if (nums[left] <= nums[mid]) {
      // Nửa tr\xe1i [left..mid] đang sắp xếp đ\xfang
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1  // target nằm trong nửa tr\xe1i
      } else {
        left = mid + 1   // target nằm trong nửa phải
      }
    } else {
      // Nửa phải [mid..right] đang sắp xếp đ\xfang
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1   // target nằm trong nửa phải
      } else {
        right = mid - 1  // target nằm trong nửa tr\xe1i
      }
    }
  }
  return -1
}`,
              bigO: "O(log n) time, O(1) space",
              insight:
                'Tìm kiếm nhị phân với một bước kiểm tra thêm: xác định nửa nào còn nguyên thứ tự để biết target nằm trong nửa nào. Mỗi bước loại một nửa mảng → tối ưu O(log n). Điều kiện `nums[left] <= nums[mid]` (chú ý dấu bằng cho left=mid) quyết định nửa trái hay phải đang "lành".',
            },
            walkthrough: [
              {
                description:
                  "nums=[4,5,6,7,0,1,2], target=0. left=0, right=6. mid=3, nums[3]=7 ≠ 0.",
                codeLineHighlight: 5,
                state: { left: 0, right: 6, mid: 3, "nums[mid]": 7 },
              },
              {
                description:
                  "nums[left]=4 ≤ nums[mid]=7 → nửa trái [4,5,6,7] sắp xếp đúng. target=0 không nằm trong [4,7] → left=mid+1=4.",
                codeLineHighlight: 8,
                state: { left: 4, right: 6, "nửa trái": [4, 5, 6, 7] },
              },
              {
                description:
                  "left=4, right=6. mid=5, nums[5]=1 ≠ 0. nums[left]=0 ≤ nums[mid]=1 → nửa trái [0,1] sắp xếp đúng.",
                codeLineHighlight: 5,
                state: { left: 4, right: 6, mid: 5, "nums[mid]": 1 },
              },
              {
                description: "target=0 nằm trong [0,1) → right=mid-1=4.",
                codeLineHighlight: 10,
                state: { left: 4, right: 4 },
              },
              {
                description:
                  "left=4, right=4. mid=4, nums[4]=0 === target → return 4.",
                codeLineHighlight: 6,
                state: { mid: 4, "nums[mid]": 0, output: 4 },
              },
            ],
            edgeCases: [
              "Mảng 1 phần tử: mid=left=right, kiểm tra trực tiếp.",
              "Target = phần tử đầu tiên sau điểm xoay (phần tử nhỏ nhất): cần đảm bảo điều kiện range check đúng.",
              "Target không tồn tại: trả về -1 sau khi left > right.",
              "Mảng không xoay: nums[left] ≤ nums[mid] luôn đúng → tìm kiếm nhị phân thông thường.",
              "Target = nums[left] hoặc Target = nums[right]: điều kiện `nums[left] <= target` và `target <= nums[right]` xử lý đúng cả hai trường hợp biên.",
            ],
            vnNote:
              "Cách tiếp cận khác: tìm pivot trước rồi binary search trong từng nửa — đúng nhưng cần 2 lần tìm kiếm nhị phân. Biến thể hay gặp: mảng có duplicate (Search in Rotated Sorted Array II #81) — worst-case O(n) do không phân biệt được hai nửa khi nums[left]==nums[mid].",
            relatedProblems: [
              "find-min-in-rotated-sorted",
              "binary-search-classic",
            ],
            relatedQaSlugs: [
              "13004-off-by-one-trong-binary-search-dung-left-right-hay-left-right",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Search in Rotated Sorted Array",
              url: "https://www.youtube.com/watch?v=U8XENwh8Oy8",
              type: "video",
              lang: "en",
              note: "phút 0-14",
            },
            {
              label: "LeetCode — Search in Rotated Sorted Array #33",
              url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
              type: "docs",
              lang: "en",
            },
            {
              label: "GeeksforGeeks — Search in Rotated Array",
              url: "https://www.geeksforgeeks.org/search-an-element-in-a-sorted-and-pivoted-array/",
              type: "article",
              lang: "en",
            },
          ],
        },
        {
          slug: "search-insert-position",
          title: {
            vi: "Vị Trí Chèn Trong Mảng Sắp Xếp",
            en: "Search Insert Position",
          },
          pattern: "binary-search",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["momo"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho bạn một mảng số nguy\xean \`nums\` đ\xe3 sắp xếp tăng dần (kh\xf4ng tr\xf9ng lặp) v\xe0 số nguy\xean \`target\`. Trả về chỉ số của \`target\` nếu t\xecm thấy. Nếu kh\xf4ng, trả về chỉ số m\xe0 \`target\` sẽ được ch\xe8n v\xe0o để mảng vẫn c\xf2n sắp xếp.

V\xed dụ:
\`\`\`ts
nums = [1, 3, 5, 6], target = 5
output = 2  // nums[2] = 5, t\xecm thấy

nums = [1, 3, 5, 6], target = 2
output = 1  // 2 sẽ ch\xe8n v\xe0o index 1, giữa 1 v\xe0 3

nums = [1, 3, 5, 6], target = 7
output = 4  // 7 sẽ ch\xe8n v\xe0o cuối mảng
\`\`\`

Đ\xe2y l\xe0 biến thể t\xecm kiếm nhị ph\xe2n kinh điển — sau khi v\xf2ng lặp kết th\xfac, \`low\` ch\xednh l\xe0 vị tr\xed cần ch\xe8n.`,
            bruteForce: {
              code: `function searchInsert(nums: number[], target: number): number {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= target) return i
  }
  return nums.length  // target lớn hơn mọi phần tử
}`,
              bigO: "O(n) time, O(1) space",
              why: "Duyệt tuần tự không khai thác tính chất đã sắp xếp. Tìm kiếm nhị phân làm được điều tương tự trong O(log n).",
            },
            optimal: {
              code: `function searchInsert(nums: number[], target: number): number {
  let low = 0
  let high = nums.length - 1
  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    if (nums[mid] === target) return mid
    if (nums[mid] < target) low = mid + 1
    else high = mid - 1
  }
  // Khi tho\xe1t v\xf2ng lặp, low l\xe0 vị tr\xed ch\xe8n đ\xfang
  return low
}`,
              bigO: "O(log n) time, O(1) space",
              insight:
                "Cách tối ưu cùng cấu trúc tìm kiếm nhị phân cổ điển, chỉ khác ở giá trị trả về khi không tìm thấy. Khi vòng lặp kết thúc (low > high), `low` luôn trỏ vào vị trí đầu tiên lớn hơn target — đó chính là nơi cần chèn.",
            },
            walkthrough: [
              {
                description:
                  "nums=[1,3,5,6], target=2. low=0, high=3. mid=1, nums[1]=3 > 2 → high=0.",
                codeLineHighlight: 7,
                state: { low: 0, high: 3, mid: 1, midVal: 3, action: "high=0" },
              },
              {
                description: "low=0, high=0. mid=0, nums[0]=1 < 2 → low=1.",
                codeLineHighlight: 6,
                state: { low: 0, high: 0, mid: 0, midVal: 1, action: "low=1" },
              },
              {
                description:
                  "low=1 > high=0 → thoát vòng lặp. return low=1. Đúng: 2 chèn vào index 1.",
                codeLineHighlight: 10,
                state: { low: 1, high: 0, result: 1 },
              },
            ],
            edgeCases: [
              "Target nhỏ hơn mọi phần tử (nums=[3,5], target=1) — high về -1, low=0 → chèn đầu mảng.",
              "Target lớn hơn mọi phần tử (nums=[1,3], target=5) — low về nums.length → chèn cuối mảng.",
              "Mảng 1 phần tử — chỉ 1 lần so sánh, đủ xác định vị trí.",
              "Target bằng chính xác phần tử đầu hoặc cuối — vẫn trả về chỉ số đúng nhờ điều kiện === trong vòng lặp.",
            ],
            vnNote:
              'Câu hỏi hay đi kèm: "Tại sao `low` là vị trí chèn đúng khi vòng lặp kết thúc?" — cần chỉ ra tính chất luôn đúng suốt vòng lặp: mọi phần tử đứng trước `low` đều nhỏ hơn target, mọi phần tử đứng sau `high` đều lớn hơn target.',
            relatedProblems: [
              "binary-search-classic",
              "find-min-in-rotated-sorted",
              "search-in-rotated-sorted",
            ],
            relatedQaSlugs: [
              "13004-off-by-one-trong-binary-search-dung-left-right-hay-left-right",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Search Insert Position",
              url: "https://www.youtube.com/watch?v=K-RYzDZkzqA",
              type: "video",
              lang: "en",
              note: "phút 0-6",
            },
            {
              label: "LeetCode — Search Insert Position",
              url: "https://leetcode.com/problems/search-insert-position/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "subsets",
          title: { vi: "Tất Cả Tập Con", en: "Subsets" },
          pattern: "backtracking",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho mảng c\xe1c số nguy\xean ph\xe2n biệt \`nums\`. Trả về tất cả tập con (power set) c\xf3 thể — bao gồm tập rỗng v\xe0 tập ch\xednh n\xf3.

V\xed dụ:
\`\`\`ts
nums = [1, 2, 3]
output = [
  [], [1], [2], [3],
  [1,2], [1,3], [2,3],
  [1,2,3]
]
// 2\xb3 = 8 tập con (n phần tử → 2ⁿ tập con)

nums = [0]
output = [[], [0]]
\`\`\`

Với mỗi phần tử c\xf3 2 lựa chọn: chọn hoặc kh\xf4ng chọn. Quay lui (backtracking) liệt k\xea đủ 2ⁿ nh\xe1nh.`,
            bruteForce: {
              code: `// Bit masking — d\xf9ng số nhị ph\xe2n đại diện cho tập con
function subsetsBitmask(nums: number[]): number[][] {
  const n = nums.length
  const result: number[][] = []

  for (let mask = 0; mask < (1 << n); mask++) {
    const subset: number[] = []
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(nums[i])
    }
    result.push(subset)
  }
  return result
}`,
              bigO: "O(n × 2ⁿ) time — 2ⁿ tập con, mỗi cái tốn O(n) để build",
              why: "Bit masking là cách thức khác để sinh 2ⁿ tập con. Backtracking tự nhiên hơn và dễ mở rộng cho các biến thể (subset with duplicates, subset sum). Cả hai có cùng Big-O.",
            },
            optimal: {
              code: `function subsets(nums: number[]): number[][] {
  const result: number[][] = []

  function backtrack(start: number, current: number[]) {
    // Mỗi trạng th\xe1i (kh\xf4ng chỉ l\xe1) l\xe0 1 tập con hợp lệ
    result.push([...current])

    for (let i = start; i < nums.length; i++) {
      current.push(nums[i])        // chọn nums[i]
      backtrack(i + 1, current)    // đệ quy với phần tử tiếp theo
      current.pop()                // quay lui — bỏ nums[i]
    }
  }

  backtrack(0, [])
  return result
}`,
              bigO: "O(n × 2ⁿ) time, O(n) space — không tính space output",
              insight:
                "Điểm khác biệt so với permutations: thêm kết quả tại MỌI node trong cây đệ quy, không chỉ ở lá. Tham số `start` đảm bảo chỉ xét phần tử từ vị trí hiện tại trở đi — tránh sinh trùng và đảm bảo thứ tự tăng dần. Quay lui sau mỗi nhánh giúp tái sử dụng mảng `current` thay vì tạo mảng mới mỗi bước — cách tối ưu bộ nhớ hơn so với tạo bản sao tại mỗi bước.",
            },
            walkthrough: [
              {
                description:
                  "backtrack(0, []): push [] vào result. result=[[]].",
                codeLineHighlight: 5,
                state: { result: [[]], current: [] },
              },
              {
                description:
                  "i=0: push 1, backtrack(1,[1]): push [1]. result=[[], [1]].",
                codeLineHighlight: 8,
                state: { result: [[], [1]], current: [1] },
              },
              {
                description:
                  "i=1 (trong backtrack(1,[1])): push 2, backtrack(2,[1,2]): push [1,2]. i=2: push 3, backtrack(3,[1,2,3]): push [1,2,3]. pop 3, pop 2.",
                codeLineHighlight: 9,
                state: { result: [[], [1], [1, 2], [1, 2, 3]], current: [1] },
              },
              {
                description:
                  "i=2 (trong backtrack(1,[1])): push 3, backtrack(2,[1,3]): push [1,3]. pop 3. pop 1. Quay lại backtrack(0).",
                codeLineHighlight: 9,
                state: {
                  result: [[], [1], [1, 2], [1, 2, 3], [1, 3]],
                  current: [],
                },
              },
              {
                description:
                  "i=1: push 2. backtrack(2,[2]): push [2], push [2,3]. pop 3, pop 2. i=2: push 3, push [3]. Kết quả: tất cả 8 tập con.",
                codeLineHighlight: 5,
                state: {
                  output: [
                    [],
                    [1],
                    [1, 2],
                    [1, 2, 3],
                    [1, 3],
                    [2],
                    [2, 3],
                    [3],
                  ],
                },
              },
            ],
            edgeCases: [
              "nums rỗng: backtrack(0,[]) push [] → trả về [[]].",
              "nums có 1 phần tử: kết quả [[], [nums[0]]] — 2 tập con.",
              "nums đã sắp xếp tăng dần: output theo thứ tự từ điển. Nếu chưa sắp xếp, sort trước nếu đề yêu cầu.",
              'Biến thể "Subsets II" (có phần tử trùng): thêm skip khi nums[i]===nums[i-1] và i>start — cần sort nums trước.',
            ],
            vnNote:
              'Biến thể hay gặp: "liệt kê tất cả tập con có tổng bằng k" — thêm điều kiện lọc vào backtrack. Pattern quay lui "choose/unchoose" tái hiện trong mọi bài liệt kê tổ hợp. Nắm vững subsets là nền tảng cho permutations và combination-sum.',
            relatedProblems: ["permutations", "combination-sum"],
            relatedQaSlugs: [
              "13008-backtracking-khi-nao-dung-va-sao-phan-biet-voi-dp",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Subsets (Backtracking)",
              url: "https://www.youtube.com/watch?v=REOH22Xwdkk",
              type: "video",
              lang: "en",
              note: "phút 0-12",
            },
            {
              label: "LeetCode — Subsets #78",
              url: "https://leetcode.com/problems/subsets/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Recursion visualization",
              url: "https://visualgo.net/en/recursion",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "three-sum",
          title: { vi: "Ba Tổng Bằng Không", en: "3Sum" },
          pattern: "two-pointer",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng", "shopee-vn"],
          estimatedMinutes: 30,
          premium: !0,
          sections: {
            intro: `Cho mảng số nguy\xean \`nums\`, t\xecm tất cả bộ ba phần tử ph\xe2n biệt theo chỉ số \`[i, j, k]\` sao cho \`nums[i] + nums[j] + nums[k] === 0\`. Kết quả kh\xf4ng được chứa bộ ba tr\xf9ng lặp.

V\xed dụ:
\`\`\`ts
nums = [-1, 0, 1, 2, -1, -4]
output = [[-1, -1, 2], [-1, 0, 1]]
// Hai bộ ba hợp lệ — kh\xf4ng c\xf3 bộ tr\xf9ng

nums = [0, 1, 1]
output = []  // kh\xf4ng c\xf3 bộ n\xe0o cộng ra 0

nums = [0, 0, 0]
output = [[0, 0, 0]]
\`\`\`

"Ph\xe2n biệt theo chỉ số" nghĩa l\xe0 c\xf9ng một gi\xe1 trị ở hai vị tr\xed kh\xe1c nhau vẫn d\xf9ng được — nhưng c\xf9ng một bộ ba gi\xe1 trị th\xec kh\xf4ng được trả ra hai lần.`,
            bruteForce: {
              code: `function threeSum(nums: number[]): number[][] {
  const result: number[][] = []
  const seen = new Set<string>()
  for (let i = 0; i < nums.length - 2; i++) {
    for (let j = i + 1; j < nums.length - 1; j++) {
      for (let k = j + 1; k < nums.length; k++) {
        if (nums[i] + nums[j] + nums[k] === 0) {
          const triple = [nums[i], nums[j], nums[k]].sort((a, b) => a - b)
          const key = triple.join(',')
          if (!seen.has(key)) { seen.add(key); result.push(triple) }
        }
      }
    }
  }
  return result
}`,
              bigO: "O(n³) time, O(n) space",
              why: "Ba vòng lặp lồng nhau kiểm tra mọi bộ ba. Với n=3000 → 27·10⁹ phép tính — hoàn toàn vượt giới hạn. Cần giảm xuống ít nhất O(n²).",
            },
            optimal: {
              code: `function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b)
  const result: number[][] = []

  for (let i = 0; i < nums.length - 2; i++) {
    // Bỏ qua gi\xe1 trị tr\xf9ng với lần trước để tr\xe1nh bộ ba lặp
    if (i > 0 && nums[i] === nums[i - 1]) continue

    let left = i + 1
    let right = nums.length - 1

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right]
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]])
        // Bỏ qua duplicate cho left v\xe0 right
        while (left < right && nums[left] === nums[left + 1]) left++
        while (left < right && nums[right] === nums[right - 1]) right--
        left++
        right--
      } else if (sum < 0) {
        left++
      } else {
        right--
      }
    }
  }
  return result
}`,
              bigO: "O(n²) time, O(1) space (không tính output)",
              insight:
                "Hình dung: sắp xếp xong thì khoá chặt phần tử đầu `nums[i]`, phần còn lại biến thành bài Two-Sum trên đoạn đã sắp — hai con trỏ từ hai đầu dồn vào giữa. Tổng nhỏ hơn 0 thì đẩy `left` sang phải cho lớn lên, lớn hơn 0 thì kéo `right` sang trái cho nhỏ lại; nhờ mảng đã sắp, mỗi nước đi loại hẳn một phía mà không bỏ sót nghiệm. Khâu dễ sai nhất là bỏ qua giá trị trùng ở cả `i`, `left` và `right` để khỏi trả ra bộ ba lặp.",
            },
            walkthrough: [
              {
                description:
                  "Sắp xếp: nums=[-4,-1,-1,0,1,2]. i=0: nums[0]=-4. left=1, right=5.",
                codeLineHighlight: 1,
                state: {
                  sorted: [-4, -1, -1, 0, 1, 2],
                  i: 0,
                  left: 1,
                  right: 5,
                },
              },
              {
                description:
                  "i cố định = -4. left=1,right=5: sum = -4+(-1)+2 = -3 < 0 → cần tổng lớn hơn → left++ (left=2).",
                codeLineHighlight: 17,
                state: { i: 0, left: 2, right: 5, sum: -3 },
              },
              {
                description:
                  "Các tổng tiếp theo vẫn < 0 (-2, -1) → left tiếp tục tăng tới khi left=right → thoát. Không có bộ ba nào chứa -4.",
                codeLineHighlight: 17,
                state: { i: 0, result: [] },
              },
              {
                description:
                  "i=1: nums[1]=-1. left=2, right=5. sum=-1+(-1)+2=0 → thêm [-1,-1,2]. Bỏ qua duplicate, left=3, right=4.",
                codeLineHighlight: 11,
                state: {
                  i: 1,
                  left: 2,
                  right: 5,
                  sum: 0,
                  result: [[-1, -1, 2]],
                },
              },
              {
                description:
                  "sum=-1+0+1=0 → thêm [-1,0,1]. left=4, right=3 → thoát.",
                codeLineHighlight: 11,
                state: {
                  i: 1,
                  left: 3,
                  right: 4,
                  sum: 0,
                  result: [
                    [-1, -1, 2],
                    [-1, 0, 1],
                  ],
                },
              },
              {
                description:
                  "i=2: nums[2]=-1 === nums[1]=-1 → skip. i=3: nums[3]=0, left=4, right=5. sum=0+1+2=3 > 0 → right--. left=right → thoát. Kết quả: [[-1,-1,2],[-1,0,1]].",
                codeLineHighlight: 5,
                state: {
                  output: [
                    [-1, -1, 2],
                    [-1, 0, 1],
                  ],
                },
              },
            ],
            edgeCases: [
              "Mảng < 3 phần tử: không thể tạo bộ ba — trả về [].",
              "Tất cả phần tử dương hoặc tất cả âm: tổng không thể = 0, trả về [].",
              "Tất cả phần tử = 0: [[0,0,0]] — vòng skip duplicate vẫn hoạt động đúng.",
              "Nhiều giá trị trùng nhau: bước skip duplicate ở cả vòng ngoài (i) lẫn vòng trong (left, right) phải được thực hiện đúng thứ tự.",
              "Giá trị lớn cỡ ±10^5: tổng vẫn nằm gọn trong khoảng số an toàn của JS (Number.MAX_SAFE_INTEGER ~9×10^15), không lo tràn số.",
            ],
            vnNote:
              'Biến thể hay gặp: trả về chỉ số thay vì giá trị (làm phức tạp bước skip duplicate). Câu hỏi mở rộng: "Nếu mảng không lọt vào RAM, xử lý thế nào?" — gợi ý external sort + two-pointer streaming.',
            relatedProblems: ["two-sum", "container-with-most-water"],
            relatedQaSlugs: [
              "13003-khi-nao-dung-two-pointer-thay-vi-hash-map-cho-bai-tim-cap",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — 3Sum (Two-Pointer sau sort)",
              url: "https://www.youtube.com/watch?v=jzZsG8n2R9A",
              type: "video",
              lang: "en",
              note: "phút 0-14",
            },
            {
              label: "LeetCode — 3Sum #15",
              url: "https://leetcode.com/problems/3sum/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Sorting (bước sort đầu tiên)",
              url: "https://visualgo.net/en/sorting",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "top-k-frequent-elements",
          title: {
            vi: "K Phần Tử Xuất Hiện Nhiều Nhất",
            en: "Top K Frequent Elements",
          },
          pattern: "hash-map",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["vng", "tiki"],
          estimatedMinutes: 25,
          premium: !0,
          sections: {
            intro: `Cho một mảng số nguy\xean \`nums\` v\xe0 số nguy\xean \`k\`. Trả về \`k\` phần tử xuất hiện nhiều nhất trong mảng. Kh\xf4ng cần sắp xếp kết quả theo thứ tự n\xe0o.

V\xed dụ:
\`\`\`ts
nums = [1, 1, 1, 2, 2, 3], k = 2
output = [1, 2]  // 1 xuất hiện 3 lần, 2 xuất hiện 2 lần

nums = [1], k = 1
output = [1]
\`\`\`

Đề b\xe0i đảm bảo đ\xe1p \xe1n l\xe0 duy nhất — kh\xf4ng c\xf3 trường hợp ho\xe0 tần suất ở vị tr\xed thứ k. R\xe0ng buộc: k ≤ số phần tử ph\xe2n biệt trong mảng.`,
            bruteForce: {
              code: `function topKFrequent(nums: number[], k: number): number[] {
  const freq = new Map<number, number>()
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1)

  // Sắp xếp theo tần suất giảm dần → lấy k đầu
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([val]) => val)
}`,
              bigO: "O(n log n) time, O(n) space",
              why: "Bước sắp xếp toàn bộ Hash Map mất O(n log n). Với k nhỏ, đây là lãng phí — ta chỉ cần k phần tử đứng đầu, không cần toàn bộ thứ tự.",
            },
            optimal: {
              code: `function topKFrequent(nums: number[], k: number): number[] {
  const freq = new Map<number, number>()
  for (const n of nums) freq.set(n, (freq.get(n) ?? 0) + 1)

  // Bucket sort: index = tần suất, value = danh s\xe1ch số c\xf3 tần suất đ\xf3
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => [])
  for (const [val, count] of freq) buckets[count].push(val)

  const result: number[] = []
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    result.push(...buckets[i])
  }
  return result.slice(0, k)
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                "Thay vì sắp xếp, dùng bucket sort: tần suất cao nhất không vượt quá n, nên ta lập mảng bucket có n+1 phần tử. Duyệt bucket từ cuối về đầu là lấy được k phần tử xuất hiện nhiều nhất trong O(n) — giải pháp tối ưu về time.",
            },
            walkthrough: [
              {
                description:
                  "Đếm tần suất: {1:3, 2:2, 3:1}. Khởi tạo buckets có 7 ô (nums.length+1=7).",
                codeLineHighlight: 1,
                state: { freq: { 1: 3, 2: 2, 3: 1 }, buckets: "Array(7) rỗng" },
              },
              {
                description:
                  "Điền bucket: buckets[3]=[1], buckets[2]=[2], buckets[1]=[3].",
                codeLineHighlight: 6,
                state: { buckets: { 1: [3], 2: [2], 3: [1] } },
              },
              {
                description:
                  "i=6..4: rỗng. i=3: buckets[3]=[1] → result=[1]. result.length=1 < k=2.",
                codeLineHighlight: 9,
                state: { i: 3, result: [1] },
              },
              {
                description:
                  "i=2: buckets[2]=[2] → result=[1,2]. result.length=2 === k=2 → dừng.",
                codeLineHighlight: 10,
                state: { i: 2, result: [1, 2] },
              },
              {
                description: "Trả về [1, 2]. Đúng với kết quả mong đợi.",
                codeLineHighlight: 12,
                state: { output: [1, 2] },
              },
            ],
            edgeCases: [
              "Tất cả phần tử giống nhau: nums=[2,2,2], k=1 → output=[2]. Bucket[3]=[2], lấy ngay.",
              "k bằng số phần tử phân biệt: trả về tất cả phần tử phân biệt. Không xảy ra out-of-bounds vì đề đảm bảo k ≤ distinct count.",
              "Tần suất bằng nhau ở vị trí k+1: đề đảm bảo đáp án duy nhất nên không cần xử lý tie-break.",
              "Mảng 1 phần tử, k=1: nums=[5], k=1 → buckets[1]=[5] → output=[5].",
              "Số âm: nums=[-1,-1,2], k=1 → freq={-1:2, 2:1}, buckets[2]=[-1] → output=[-1]. Hash Map xử lý số âm bình thường.",
            ],
            vnNote:
              'Biến thể hay gặp: "top-k theo điểm số" (leaderboard) — cùng kỹ thuật bucket sort hoặc Heap. Mở rộng: streaming data với tần suất cập nhật liên tục cần cấu trúc duy trì top-k động (min-Heap size k).',
            relatedProblems: ["two-sum", "group-anagrams"],
            relatedQaSlugs: [
              "13001-khi-nao-nen-dung-hash-map-thay-vi-duyet-mang",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Top K Frequent Elements (bucket sort O(n))",
              url: "https://www.youtube.com/watch?v=YPTqKIgVk-k",
              type: "video",
              lang: "en",
              note: "phút 0-10",
            },
            {
              label: "LeetCode — Top K Frequent Elements #347",
              url: "https://leetcode.com/problems/top-k-frequent-elements/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Sorting visualization (bucket sort)",
              url: "https://visualgo.net/en/sorting",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "two-sum",
          title: { vi: "Hai Tổng", en: "Two Sum" },
          pattern: "hash-map",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["vng", "fpt"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho bạn một mảng \`nums\` v\xe0 số nguy\xean \`target\`. T\xecm 2 chỉ số \`i\`, \`j\` (i ≠ j) sao cho \`nums[i] + nums[j] === target\`. Trả về cặp chỉ số đ\xf3.

V\xed dụ:
\`\`\`ts
nums = [2, 7, 11, 15], target = 9
output = [0, 1]  // v\xec nums[0] + nums[1] = 2 + 7 = 9
\`\`\`

Giả thiết: lu\xf4n c\xf3 đ\xfang 1 lời giải. Kh\xf4ng được d\xf9ng c\xf9ng phần tử 2 lần.`,
            bruteForce: {
              code: `function twoSum(nums: number[], target: number): [number, number] | null {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j]
    }
  }
  return null
}`,
              bigO: "O(n²) time, O(1) space",
              why: "Hai vòng lặp lồng nhau kiểm tra tất cả cặp phần tử. Với n=10⁴ → 10⁸ phép so sánh, vượt giới hạn thời gian cho phép.",
            },
            optimal: {
              code: `function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>()  // value → index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i]
    if (seen.has(complement)) return [seen.get(complement)!, i]
    seen.set(nums[i], i)
  }
  return null
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                "Dùng Hash Map lưu mỗi giá trị đã thấy kèm chỉ số. Mỗi bước chỉ cần tra cứu `target - nums[i]` xem đã tồn tại chưa — O(1) average. Trade-off: tốn O(n) space để giảm time từ O(n²) xuống O(n).",
            },
            walkthrough: [
              {
                description:
                  "i=0: nums[0]=2. complement = 9−2 = 7. Tra `seen` → đang rỗng, chưa có 7. Lưu {2 → 0} (giá trị → chỉ số).",
                codeLineHighlight: 4,
                state: {
                  i: 0,
                  value: 2,
                  complement: 7,
                  seen: { 2: 0 },
                  found: null,
                },
              },
              {
                description:
                  "i=1: nums[1]=7. complement = 9−7 = 2. Tra `seen` → CÓ key 2 (đã lưu ở bước trước, tại index 0)!",
                codeLineHighlight: 3,
                state: {
                  i: 1,
                  value: 7,
                  complement: 2,
                  seen: { 2: 0 },
                  hit: !0,
                },
              },
              {
                description:
                  "Tìm thấy cặp bù nhau → trả về [0, 1] vì nums[0] + nums[1] = 2 + 7 = 9.",
                codeLineHighlight: 4,
                state: { found: [0, 1] },
              },
            ],
            edgeCases: [
              "Mảng có 2 phần tử bằng nhau cộng đúng target (ví dụ [3, 3], target=6) — vẫn đúng vì ta check seen TRƯỚC khi set, nên index 0 và 1 không trùng nhau.",
              "Số âm: target=-5, nums=[-3, -2] → complement=-5-(-3)=-2, tìm thấy đúng.",
              "Phần tử 0: nums=[0, 4, 3, 0], target=0 → trả về [0, 3], không phải dùng cùng index.",
              "Mảng rỗng hoặc 1 phần tử — đề giả định luôn có lời giải, nhưng code vẫn return null nếu không tìm thấy để tránh crash.",
            ],
            vnNote:
              "Biến thể hay gặp: 3-sum (tìm 3 phần tử thay vì 2), trả về giá trị thay vì chỉ số, hoặc liệt kê tất cả cặp hợp lệ thay vì chỉ 1.",
            relatedProblems: [
              "valid-anagram",
              "contains-duplicate",
              "group-anagrams",
            ],
            relatedQaSlugs: [
              "13001-khi-nao-nen-dung-hash-map-thay-vi-duyet-mang",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Two Sum (tối ưu Hash Map)",
              url: "https://www.youtube.com/watch?v=KLlXCFG5TnA",
              type: "video",
              lang: "en",
              note: "phút 0-8",
            },
            {
              label: "LeetCode — Two Sum",
              url: "https://leetcode.com/problems/two-sum/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Hash Table visualization",
              url: "https://visualgo.net/en/hashtable",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "two-sum-sorted",
          title: {
            vi: "Hai Tổng Trên Mảng Sắp Xếp",
            en: "Two Sum II - Input Array Is Sorted",
          },
          pattern: "two-pointer",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["vng", "momo"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho bạn một mảng số nguy\xean \`numbers\` đ\xe3 được sắp xếp tăng dần (1-indexed). T\xecm 2 chỉ số \`i\`, \`j\` (i < j) sao cho \`numbers[i] + numbers[j] === target\`. Trả về \`[i, j]\` theo chỉ số 1-based.

V\xed dụ:
\`\`\`ts
numbers = [2, 7, 11, 15], target = 9
output = [1, 2]  // numbers[1-1] + numbers[2-1] = 2 + 7 = 9

numbers = [2, 3, 4], target = 6
output = [1, 3]  // 2 + 4 = 6
\`\`\`

B\xe0i n\xe0y kh\xe1c Two Sum gốc ở chỗ mảng đ\xe3 sắp xếp — đ\xe2y l\xe0 "t\xedn hiệu" r\xf5 r\xe0ng để d\xf9ng Hai con trỏ (Two-Pointer) thay v\xec Hash Map.`,
            bruteForce: {
              code: `function twoSumSorted(numbers: number[], target: number): [number, number] {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) return [i + 1, j + 1]
    }
  }
  return [-1, -1]  // kh\xf4ng thể xảy ra theo đề b\xe0i
}`,
              bigO: "O(n²) time, O(1) space",
              why: 'Hai vòng lặp lồng nhau bỏ qua hoàn toàn thông tin "mảng đã sắp xếp". Đây là dấu hiệu nên dùng Hai con trỏ (Two-Pointer) để tận dụng việc mảng đã sắp xếp.',
            },
            optimal: {
              code: `function twoSumSorted(numbers: number[], target: number): [number, number] {
  let left = 0
  let right = numbers.length - 1
  while (left < right) {
    const sum = numbers[left] + numbers[right]
    if (sum === target) return [left + 1, right + 1]
    if (sum < target) left++   // cần tổng lớn hơn → dịch tr\xe1i sang phải
    else right--               // cần tổng nhỏ hơn → dịch phải sang tr\xe1i
  }
  return [-1, -1]
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Đây là cách tối ưu khi mảng đã sắp xếp: một con trỏ ở đầu và một ở cuối: tổng quá nhỏ → dịch con trỏ trái lên, tổng quá lớn → dịch con trỏ phải xuống. Mỗi bước loại bỏ ít nhất 1 phần tử, tổng cộng O(n) bước.",
            },
            walkthrough: [
              {
                description:
                  "left=0, right=3. sum=numbers[0]+numbers[3]=2+15=17 > target=9 → right--.",
                codeLineHighlight: 7,
                state: { left: 0, right: 3, sum: 17, action: "right--" },
              },
              {
                description: "left=0, right=2. sum=2+11=13 > 9 → right--.",
                codeLineHighlight: 7,
                state: { left: 0, right: 2, sum: 13, action: "right--" },
              },
              {
                description:
                  "left=0, right=1. sum=2+7=9 === target → return [1, 2].",
                codeLineHighlight: 5,
                state: { left: 0, right: 1, sum: 9, result: [1, 2] },
              },
            ],
            edgeCases: [
              "Mảng 2 phần tử — left=0, right=1, chỉ 1 lần kiểm tra, đủ xử lý đúng.",
              "Phần tử âm: numbers=[-3, -1, 0, 2, 3], target=0 → Hai con trỏ vẫn chạy đúng.",
              "Cặp đáp án nằm sát nhau: numbers=[2, 3, 3, 5], target=6 → hai con trỏ thu hẹp dần, gặp cặp 3+3 ở giữa và trả về chỉ số của chúng.",
              "Đề bài đảm bảo luôn có lời giải — nhưng code vẫn nên return giá trị sentinel để không lỗi TypeScript.",
            ],
            vnNote:
              'Câu hỏi phân loại hay gặp: "mảng chưa sắp xếp — bạn có dùng Two-Pointer không?" — câu trả lời đúng là không được, phải dùng Hash Map hoặc sắp xếp trước.',
            relatedProblems: [
              "three-sum",
              "container-with-most-water",
              "valid-palindrome",
            ],
            relatedQaSlugs: [
              "13003-khi-nao-dung-two-pointer-thay-vi-hash-map-cho-bai-tim-cap",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Two Pointers pattern",
              url: "https://www.youtube.com/watch?v=VEPCm3BCtik",
              type: "video",
              lang: "en",
              note: "phút 0-9",
            },
            {
              label: "LeetCode — Two Sum II",
              url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "valid-anagram",
          title: { vi: "Xác Nhận Anagram", en: "Valid Anagram" },
          pattern: "hash-map",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["fpt", "momo"],
          estimatedMinutes: 12,
          premium: !1,
          sections: {
            intro: `Cho hai chuỗi k\xfd tự \`s\` v\xe0 \`t\`. Trả về \`true\` nếu \`t\` l\xe0 anagram của \`s\` — tức l\xe0 \`t\` được tạo bằng c\xe1ch sắp xếp lại to\xe0n bộ k\xfd tự của \`s\`.

V\xed dụ:
\`\`\`ts
s = "anagram", t = "nagaram"
output = true  // c\xf9ng k\xfd tự, kh\xe1c thứ tự

s = "rat", t = "car"
output = false  // 'r','a','t' ≠ 'c','a','r'
\`\`\`

Giả thiết: chỉ chứa k\xfd tự thường tiếng Anh (a-z). Hai chuỗi anagram phải c\xf3 c\xf9ng độ d\xe0i.`,
            bruteForce: {
              code: `function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false
  // Sắp xếp cả hai chuỗi rồi so s\xe1nh
  return s.split('').sort().join('') === t.split('').sort().join('')
}`,
              bigO: "O(n log n) time, O(n) space",
              why: "Sắp xếp chuỗi dài n tốn O(n log n). Cách này đơn giản nhưng chậm hơn cần thiết — Hash Map làm được trong O(n).",
            },
            optimal: {
              code: `function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false
  const count = new Map<string, number>()
  // Đếm tần suất k\xfd tự trong s
  for (const ch of s) count.set(ch, (count.get(ch) ?? 0) + 1)
  // Trừ tần suất theo t
  for (const ch of t) {
    const freq = count.get(ch)
    if (!freq) return false  // k\xfd tự kh\xf4ng c\xf3 trong s hoặc đ\xe3 d\xf9ng hết
    count.set(ch, freq - 1)
  }
  return true
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                'Đây là cách tối ưu: đếm tần suất ký tự của `s` vào Hash Map, rồi "tiêu hao" theo từng ký tự của `t`. Nếu ký tự nào đó thiếu hoặc bằng 0 → không phải anagram. Space thực tế O(1) vì chỉ có 26 ký tự a-z.',
            },
            walkthrough: [
              {
                description:
                  's="cat", t="act". Độ dài bằng nhau (3=3) → tiếp tục.',
                codeLineHighlight: 2,
                state: { s: "cat", t: "act", sameLength: !0 },
              },
              {
                description:
                  'Đếm tần suất ký tự của s="cat": count = {c:1, a:1, t:1}.',
                codeLineHighlight: 4,
                state: { phase: "đếm s", count: { c: 1, a: 1, t: 1 } },
              },
              {
                description: 't[0]="a": count["a"]=1 (>0) → giảm còn 0.',
                codeLineHighlight: 8,
                state: { ch: "a", count: { c: 1, a: 0, t: 1 } },
              },
              {
                description: 't[1]="c": count["c"]=1 (>0) → giảm còn 0.',
                codeLineHighlight: 8,
                state: { ch: "c", count: { c: 0, a: 0, t: 1 } },
              },
              {
                description:
                  't[2]="t": count["t"]=1 (>0) → giảm còn 0. Hết vòng lặp, không ký tự nào thiếu → return true.',
                codeLineHighlight: 11,
                state: { ch: "t", count: { c: 0, a: 0, t: 0 }, result: !0 },
              },
            ],
            edgeCases: [
              "Hai chuỗi rỗng — cùng độ dài 0, return true (xem là anagram của nhau).",
              "Độ dài khác nhau — check ngay đầu, return false không cần duyệt.",
              'Ký tự lặp nhiều lần: s="aab", t="baa" — count phải khớp chính xác tần suất.',
              'Ký tự trong t nhiều hơn s: s="ab", t="aab" — freq của "a" về 0 rồi nhưng t còn dùng thêm → return false.',
            ],
            vnNote:
              "Biến thể hay gặp: Unicode (tiếng Việt có dấu) — lúc đó O(1) space không còn đúng vì số ký tự có thể rất lớn. Biến thể khác: không phân biệt hoa/thường.",
            relatedProblems: [
              "contains-duplicate",
              "group-anagrams",
              "two-sum",
            ],
            relatedQaSlugs: [
              "13001-khi-nao-nen-dung-hash-map-thay-vi-duyet-mang",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Valid Anagram",
              url: "https://www.youtube.com/watch?v=9UtInBqnCgA",
              type: "video",
              lang: "en",
              note: "phút 0-7",
            },
            {
              label: "LeetCode — Valid Anagram",
              url: "https://leetcode.com/problems/valid-anagram/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "valid-palindrome",
          title: { vi: "Xác Nhận Palindrome", en: "Valid Palindrome" },
          pattern: "two-pointer",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["fpt"],
          estimatedMinutes: 12,
          premium: !1,
          sections: {
            intro: `Cho bạn một chuỗi \`s\`. Sau khi chuyển tất cả k\xfd tự hoa th\xe0nh thường v\xe0 loại bỏ k\xfd tự kh\xf4ng phải chữ-số, h\xe3y kiểm tra xem chuỗi c\xf2n lại c\xf3 phải palindrome kh\xf4ng — tức l\xe0 đọc xu\xf4i v\xe0 ngược đều giống nhau.

V\xed dụ:
\`\`\`ts
s = "A man, a plan, a canal: Panama"
output = true  // sau khi l\xe0m sạch: "amanaplanacanalpanama" — đọc xu\xf4i ngược giống nhau

s = "race a car"
output = false  // sau khi l\xe0m sạch: "raceacar" — kh\xe1c nhau
\`\`\`

Kỹ thuật Hai con trỏ (Two-Pointer) xử l\xfd tại chỗ m\xe0 kh\xf4ng cần tạo chuỗi mới — O(1) space thực sự.`,
            bruteForce: {
              code: `function isPalindrome(s: string): boolean {
  // Lọc v\xe0 chuẩn h\xf3a chuỗi
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '')
  return cleaned === cleaned.split('').reverse().join('')
}`,
              bigO: "O(n) time, O(n) space",
              why: "Tạo chuỗi `cleaned` và chuỗi đảo ngược — mỗi cái tốn O(n) space. Cách đơn giản nhưng tốn bộ nhớ không cần thiết.",
            },
            optimal: {
              code: `function isPalindrome(s: string): boolean {
  let left = 0
  let right = s.length - 1
  while (left < right) {
    // Bỏ qua k\xfd tự kh\xf4ng phải chữ-số
    while (left < right && !isAlphanumeric(s[left])) left++
    while (left < right && !isAlphanumeric(s[right])) right--
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false
    left++
    right--
  }
  return true
}

function isAlphanumeric(ch: string): boolean {
  const code = ch.charCodeAt(0)
  return (code >= 48 && code <= 57)   // 0-9
    || (code >= 65 && code <= 90)     // A-Z
    || (code >= 97 && code <= 122)    // a-z
}`,
              bigO: "O(n) time, O(1) space",
              insight:
                "Cách tối ưu: hai con trỏ tiến vào giữa, mỗi bước nhảy qua ký tự không hợp lệ. Không tạo chuỗi mới — xử lý trực tiếp trên chuỗi gốc. Dừng khi 2 con trỏ gặp nhau.",
            },
            walkthrough: [
              {
                description:
                  "s=\"a,bba\". left=0 ('a'), right=4 ('a') — cả hai là chữ-số, 'a'='a' khớp → tiến vào trong.",
                codeLineHighlight: 6,
                state: {
                  left: 0,
                  right: 4,
                  leftChar: "a",
                  rightChar: "a",
                  action: "khớp → vào trong",
                },
              },
              {
                description:
                  "left=1 trỏ ',' (không phải chữ-số) → nhảy qua: left=2 ('b'). So sánh 'b' (index 2) với 'b' (index 3): khớp.",
                codeLineHighlight: 4,
                state: {
                  left: 2,
                  right: 3,
                  leftChar: "b",
                  rightChar: "b",
                  action: "skip dấu phẩy → khớp",
                },
              },
              {
                description:
                  "Sau khi tiến tiếp, left(3) vượt right(2) → hai con trỏ gặp/vượt nhau, đã duyệt hết mà không gặp mismatch → return true.",
                codeLineHighlight: 10,
                state: { left: 3, right: 2, result: !0 },
              },
            ],
            edgeCases: [
              "Chuỗi rỗng — sau khi lọc không có ký tự nào, return true (palindrome rỗng).",
              'Chỉ có ký tự đặc biệt "!!! ???" — sau lọc là chuỗi rỗng, return true.',
              'Một ký tự alphanumeric "a" — left=right=0, vòng lặp while (left < right) không chạy, return true.',
              'Tất cả ký tự không phải alphanumeric xen kẽ giữa palindrome: "A.,B" → cleaned "ab" → không phải palindrome.',
            ],
            vnNote:
              'Biến thể hay gặp: "Xóa đúng 1 ký tự để tạo palindrome" (LeetCode 680) — cần xử lý thêm trường hợp bỏ left hoặc bỏ right khi gặp mismatch.',
            relatedProblems: [
              "two-sum-sorted",
              "three-sum",
              "container-with-most-water",
            ],
            relatedQaSlugs: [
              "13003-khi-nao-dung-two-pointer-thay-vi-hash-map-cho-bai-tim-cap",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Valid Palindrome",
              url: "https://www.youtube.com/watch?v=jJXJ16kPFWg",
              type: "video",
              lang: "en",
              note: "phút 0-9",
            },
            {
              label: "LeetCode — Valid Palindrome",
              url: "https://leetcode.com/problems/valid-palindrome/",
              type: "docs",
              lang: "en",
            },
          ],
        },
        {
          slug: "valid-parentheses",
          title: { vi: "Ngoặc Hợp Lệ", en: "Valid Parentheses" },
          pattern: "stack",
          tracks: ["foundations"],
          difficulty: "easy",
          companies: ["fpt", "momo"],
          estimatedMinutes: 15,
          premium: !1,
          sections: {
            intro: `Cho chuỗi \`s\` chỉ gồm c\xe1c k\xfd tự \`()[]{}\`. Trả về \`true\` nếu chuỗi đ\xf3ng-mở ngoặc hợp lệ: mỗi ngoặc mở c\xf3 một ngoặc đ\xf3ng c\xf9ng loại, v\xe0 đ\xf3ng đ\xfang thứ tự.

\`\`\`ts
s = "()[]{}"   → true
s = "([])"     → true   // lồng nhau đ\xfang
s = "(]"       → false  // sai loại
s = "([)]"     → false  // sai thứ tự lồng
\`\`\`

\xdd ch\xednh: ngoặc mở gần nhất phải được đ\xf3ng trước. "Gần nhất, xử l\xfd trước" ch\xednh l\xe0 t\xednh chất LIFO của ngăn xếp (stack).`,
            bruteForce: {
              code: `function isValidNaive(s: string): boolean {
  let prev = ''
  // Xo\xe1 dần c\xe1c cặp liền kề "()", "[]", "{}" cho tới khi kh\xf4ng xo\xe1 được nữa
  while (prev !== s) {
    prev = s
    s = s.replace('()', '').replace('[]', '').replace('{}', '')
  }
  return s.length === 0
}`,
              bigO: "O(n²) time, O(n) space",
              why: 'Mỗi lần replace quét lại gần như toàn chuỗi, và phải lặp tới khi chuỗi không đổi. Chuỗi dạng "(((...)))" làm số vòng lặp tỉ lệ với độ dài → O(n²).',
            },
            optimal: {
              code: `function isValid(s: string): boolean {
  const stack: string[] = []
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' }

  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch)
    } else {
      // k\xfd tự đ\xf3ng: đỉnh ngăn xếp phải l\xe0 k\xfd tự mở khớp
      // stack rỗng → trả ngay false (đ\xf3ng m\xe0 kh\xf4ng c\xf3 mở trước)
      if (!stack.length || stack.pop() !== pairs[ch]) return false
    }
  }

  return stack.length === 0
}`,
              bigO: "O(n) time, O(n) space",
              insight:
                "Cách tối ưu: gặp ngoặc mở thì đẩy vào ngăn xếp; gặp ngoặc đóng thì lấy đỉnh ra so khớp — đỉnh chính là ngoặc mở gần nhất chưa đóng. Sai loại hoặc ngăn xếp rỗng khi pop → không hợp lệ. Cuối cùng ngăn xếp phải rỗng (không còn ngoặc mở thừa).",
            },
            walkthrough: [
              {
                description:
                  's="([])". ch="(" là ngoặc mở → push. stack=["("].',
                codeLineHighlight: 6,
                state: { ch: "(", stack: ["("] },
              },
              {
                description: 'ch="[" là ngoặc mở → push. stack=["(","["].',
                codeLineHighlight: 6,
                state: { ch: "[", stack: ["(", "["] },
              },
              {
                description:
                  'ch="]" là đóng. pop()="[" === pairs["]"]="[" → khớp. stack=["("].',
                codeLineHighlight: 9,
                state: { ch: "]", popped: "[", stack: ["("] },
              },
              {
                description:
                  'ch=")" là đóng. pop()="(" === pairs[")"]="(" → khớp. stack=[].',
                codeLineHighlight: 9,
                state: { ch: ")", popped: "(", stack: [] },
              },
              {
                description: "Hết chuỗi. stack rỗng → trả về true.",
                codeLineHighlight: 13,
                state: { stack: [], result: !0 },
              },
            ],
            edgeCases: [
              'Chuỗi rỗng "" → ngăn xếp rỗng → true.',
              'Chỉ một ngoặc mở "(" → cuối cùng stack còn phần tử → false.',
              'Bắt đầu bằng ngoặc đóng ")" → pop() trên stack rỗng trả về undefined ≠ pairs → false.',
              "Số ngoặc lẻ → chắc chắn không khớp hết → false.",
            ],
            vnNote:
              "Biến thể hay gặp khi phỏng vấn: thêm loại ngoặc khác (vd góc nhọn), hoặc yêu cầu trả về vị trí ký tự lỗi đầu tiên thay vì true/false. Cùng một ý: dùng ngăn xếp ghi nhớ ngoặc mở gần nhất.",
            relatedProblems: ["min-stack"],
            relatedQaSlugs: [
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "VNOI Wiki — Stack (ngăn xếp)",
              url: "https://wiki.vnoi.info/algo/data-structures/Stack",
              type: "vn-blog",
              lang: "vi",
            },
            {
              label: "NeetCode — Valid Parentheses",
              url: "https://www.youtube.com/watch?v=_lTW701CTDw",
              type: "video",
              lang: "en",
            },
            {
              label: "LeetCode — Valid Parentheses #20",
              url: "https://leetcode.com/problems/valid-parentheses/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Stack",
              url: "https://visualgo.net/en/list",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "word-break",
          title: { vi: "Tách Chuỗi Thành Từ", en: "Word Break" },
          pattern: "dp-1d",
          tracks: ["intermediate"],
          difficulty: "medium",
          companies: ["shopee-vn"],
          estimatedMinutes: 30,
          premium: !0,
          sections: {
            intro: `Cho chuỗi \`s\` v\xe0 danh s\xe1ch từ \`wordDict\`. Hỏi c\xf3 thể t\xe1ch \`s\` th\xe0nh chuỗi c\xe1c từ trong \`wordDict\` kh\xf4ng? Từ c\xf3 thể d\xf9ng nhiều lần.

V\xed dụ:
\`\`\`ts
s = "leetcode", wordDict = ["leet","code"]
output = true  // "leet" + "code"

s = "applepenapple", wordDict = ["apple","pen"]
output = true  // "apple" + "pen" + "apple"

s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
output = false  // kh\xf4ng c\xf3 c\xe1ch t\xe1ch hợp lệ
\`\`\`

C\xe1i bẫy: cắt tham lam theo từ khớp đầu ti\xean l\xe0 sai. Với "catsandog", cắt được "cat" rồi "sand" tưởng sắp xong, nhưng c\xf2n lại "og" — kh\xf4ng từ n\xe0o khớp, m\xe0 giờ đ\xe3 qu\xe1 muộn để l\xf9i lại chọn "cats". Phải c\xe2n nhắc được mọi c\xe1ch cắt m\xe0 vẫn kh\xf4ng t\xednh lại chồng ch\xe9o.`,
            bruteForce: {
              code: `// Đệ quy kh\xf4ng memoization — kiểm tra mọi c\xe1ch t\xe1ch
function wordBreakNaive(s: string, wordDict: string[]): boolean {
  const wordSet = new Set(wordDict)

  function dfs(start: number): boolean {
    if (start === s.length) return true
    for (let end = start + 1; end <= s.length; end++) {
      const word = s.slice(start, end)
      if (wordSet.has(word) && dfs(end)) return true
    }
    return false
  }

  return dfs(0)
}`,
              bigO: "O(2ⁿ) time — mỗi vị trí có thể tách hoặc không",
              why: "Tính lại cùng subproblem từ nhiều nhánh khác nhau. Thêm memoization (lưu kết quả dfs(i)) sẽ giảm xuống O(n²×m) — tương đương DP bottom-up.",
            },
            optimal: {
              code: `function wordBreak(s: string, wordDict: string[]): boolean {
  const wordSet = new Set(wordDict)
  const n = s.length

  // dp[i] = true nếu s[0..i-1] t\xe1ch được th\xe0nh c\xe1c từ trong dict
  const dp = new Array(n + 1).fill(false)
  dp[0] = true  // chuỗi rỗng lu\xf4n "t\xe1ch được"

  for (let i = 1; i <= n; i++) {
    for (const word of wordSet) {
      const len = word.length
      if (i >= len && dp[i - len] && s.slice(i - len, i) === word) {
        dp[i] = true
        break  // t\xecm thấy 1 c\xe1ch l\xe0 đủ
      }
    }
  }

  return dp[n]
}`,
              bigO: "O(n × m × L) time — n ký tự, m từ trong dict, L độ dài từ trung bình",
              insight:
                'Hình dung một dãy cờ `dp[i]` = "đã cắt gọn đúng i ký tự đầu chưa?". `dp[0]` bật sẵn vì chuỗi rỗng coi như cắt xong. Để biết `dp[i]`, nhìn ngược lại: có từ nào trong dict kết thúc đúng tại i, mà đoạn đứng trước nó (`dp[i-len]`) cũng đã cắt được không — chỉ cần một là đủ bật `dp[i]`. Quét i từ trái sang phải nên mọi ô phía trước luôn tính xong trước khi cần tới. Cách này hơn đệ quy + memo ở chỗ khỏi tốn call stack lẫn overhead gọi hàm.',
            },
            walkthrough: [
              {
                description:
                  's="leetcode", wordDict=["leet","code"]. dp=[T,F,F,F,F,F,F,F,F] (n=8, indices 0..8).',
                codeLineHighlight: 5,
                state: { dp: [!0, !1, !1, !1, !1, !1, !1, !1, !1] },
              },
              {
                description:
                  'i=1,2,3: thử "leet"(len=4): i<4 → bỏ. thử "code"(len=4): i<4 → bỏ. dp[1]=dp[2]=dp[3]=false.',
                codeLineHighlight: 9,
                state: { i: 3, dp: [!0, !1, !1, !1, "?", "?", "?", "?", "?"] },
              },
              {
                description:
                  'i=4: thử "leet"(len=4): dp[0]=true, s[0..3]="leet"==="leet" ✓ → dp[4]=true.',
                codeLineHighlight: 10,
                state: { i: 4, dp: [!0, !1, !1, !1, !0, "?", "?", "?", "?"] },
              },
              {
                description:
                  "i=5,6,7: thử cả 2 từ, không từ nào khớp từ vị trí có dp=true. dp[5..7]=false.",
                codeLineHighlight: 9,
                state: { i: 7, dp: [!0, !1, !1, !1, !0, !1, !1, !1, "?"] },
              },
              {
                description:
                  'i=8: thử "code"(len=4): dp[4]=true, s[4..7]="code"==="code" ✓ → dp[8]=true. Trả về dp[8]=true.',
                codeLineHighlight: 14,
                state: { output: !0, dp: [!0, !1, !1, !1, !0, !1, !1, !1, !0] },
              },
            ],
            edgeCases: [
              's="" (rỗng): dp[0]=true → trả về true ngay.',
              "wordDict rỗng: dp[i] không bao giờ được set true → trả về false.",
              'Từ dùng nhiều lần: s="aaaa", wordDict=["a"] → dp=[T,T,T,T,T] → true.',
              'Chuỗi con khớp nhưng không hoàn chỉnh: s="catsandog" — "cat"+"sand" đến vị trí 7, nhưng "og" không trong dict → false.',
              "Từ dài hơn s: bỏ qua vì điều kiện `i >= len`.",
            ],
            vnNote:
              'Biến thể hay gặp: "Word Break II" — liệt kê tất cả cách tách hợp lệ (cần quay lui + memoization, phức tạp hơn nhiều). Mảng dp có kích thước n+1 — dp[0] là base case. Bài này liên quan đến autocomplete/suggestion engine: kiểm tra chuỗi nhập có tạo thành câu hợp lệ không.',
            relatedProblems: [
              "house-robber",
              "climbing-stairs",
              "combination-sum",
            ],
            relatedQaSlugs: [
              "13007-quy-hoach-dong-1-chieu-khi-nao-dung-va-sao-biet-duoc",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Word Break (DP Bottom-Up)",
              url: "https://www.youtube.com/watch?v=Sx9NNgInc3A",
              type: "video",
              lang: "en",
              note: "phút 0-14",
            },
            {
              label: "LeetCode — Word Break #139",
              url: "https://leetcode.com/problems/word-break/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — Dynamic Programming",
              url: "https://visualgo.net/en/recursion",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
        {
          slug: "word-ladder",
          title: { vi: "Nấc Thang Từ", en: "Word Ladder" },
          pattern: "bfs",
          tracks: ["advanced"],
          difficulty: "hard",
          companies: ["vng"],
          estimatedMinutes: 40,
          premium: !0,
          sections: {
            intro: `Cho một từ bắt đầu \`beginWord\`, từ kết th\xfac \`endWord\`, v\xe0 danh s\xe1ch từ \`wordList\`. Mỗi bước biến đổi thay đ\xfang 1 k\xfd tự v\xe0 từ kết quả phải c\xf3 trong \`wordList\`. T\xecm số bước ngắn nhất để biến \`beginWord\` th\xe0nh \`endWord\`. Trả về 0 nếu kh\xf4ng c\xf3 đường.

V\xed dụ:
\`\`\`ts
beginWord = "hit", endWord = "cog"
wordList = ["hot","dot","dog","lot","log","cog"]
output = 5
// "hit" → "hot" → "dot" → "dog" → "cog"
\`\`\`

Mỗi lớp BFS tương ứng với 1 bước biến đổi. Mục ti\xeau l\xe0 t\xecm lớp đầu ti\xean chứa \`endWord\`.`,
            bruteForce: {
              code: `// DFS kh\xf4ng đảm bảo đường ngắn nhất — phải thử mọi nh\xe1nh
function ladderLengthDFS(
  beginWord: string,
  endWord: string,
  wordList: string[]
): number {
  const wordSet = new Set(wordList)
  let minLen = Infinity

  function dfs(word: string, visited: Set<string>, steps: number) {
    if (word === endWord) {
      minLen = Math.min(minLen, steps)
      return
    }
    for (const w of wordSet) {
      if (!visited.has(w) && diffByOne(word, w)) {
        visited.add(w)
        dfs(w, visited, steps + 1)
        visited.delete(w)
      }
    }
  }

  function diffByOne(a: string, b: string): boolean {
    let diff = 0
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) diff++
      if (diff > 1) return false
    }
    return diff === 1
  }

  dfs(beginWord, new Set([beginWord]), 1)
  return minLen === Infinity ? 0 : minLen
}`,
              bigO: "O(N! × L) time trong trường hợp xấu nhất — duyệt mọi hoán vị từ",
              why: "DFS không đảm bảo tìm đường ngắn nhất trước, phải thử toàn bộ không gian tìm kiếm. BFS mới đảm bảo đường ngắn nhất vì duyệt theo lớp.",
            },
            optimal: {
              code: `function ladderLength(
  beginWord: string,
  endWord: string,
  wordList: string[]
): number {
  const wordSet = new Set(wordList)
  if (!wordSet.has(endWord)) return 0

  const queue: string[] = [beginWord]
  const visited = new Set<string>([beginWord])
  let steps = 1

  while (queue.length > 0) {
    const size = queue.length
    for (let i = 0; i < size; i++) {
      const word = queue.shift()!
      if (word === endWord) return steps

      // Thử thay từng k\xfd tự từ 'a' đến 'z'
      for (let j = 0; j < word.length; j++) {
        for (let c = 97; c <= 122; c++) {
          const next = word.slice(0, j) + String.fromCharCode(c) + word.slice(j + 1)
          if (wordSet.has(next) && !visited.has(next)) {
            visited.add(next)
            queue.push(next)
          }
        }
      }
    }
    steps++
  }
  return 0
}`,
              bigO: "O(N × L × 26) time, O(N × L) space — N từ trong wordList, L độ dài từ",
              insight:
                "BFS đảm bảo tìm đường ngắn nhất: mỗi lớp = 1 bước biến đổi. Thay vì so sánh từng cặp (O(N²)), ta sinh 26×L ứng viên từ chữ cái và tra cứu trong Set O(1). Giải pháp tối ưu hơn là BFS hai chiều (từ cả hai đầu), nhưng đơn chiều đã đủ cho phỏng vấn.",
            },
            walkthrough: [
              {
                description:
                  'Khởi tạo: wordSet = {"hot","dot","dog","lot","log","cog"}, queue=["hit"], visited={"hit"}, steps=1.',
                codeLineHighlight: 4,
                state: { queue: ["hit"], steps: 1, visited: ["hit"] },
              },
              {
                description:
                  'Lớp 1 (steps=1): xử lý "hit". Thay h→h,i→... tìm "hot" ∈ wordSet, chưa visited → thêm vào queue. steps→2.',
                codeLineHighlight: 16,
                state: {
                  processing: "hit",
                  found: "hot",
                  queue: ["hot"],
                  steps: 2,
                },
              },
              {
                description:
                  'Lớp 2 (steps=2): xử lý "hot". Tìm "dot","lot" ∈ wordSet → thêm cả hai. steps→3.',
                codeLineHighlight: 16,
                state: { processing: "hot", found: ["dot", "lot"], steps: 3 },
              },
              {
                description:
                  'Lớp 3 (steps=3): xử lý "dot","lot". Tìm "dog","log" → thêm vào. steps→4.',
                codeLineHighlight: 16,
                state: {
                  processing: ["dot", "lot"],
                  found: ["dog", "log"],
                  steps: 4,
                },
              },
              {
                description:
                  'Lớp 4 (steps=4): xử lý "dog","log". Tìm "cog" → thêm. Lớp 5: xử lý "cog" === endWord → trả về 5.',
                codeLineHighlight: 12,
                state: { output: 5 },
              },
            ],
            edgeCases: [
              "endWord không có trong wordList → trả về 0 ngay từ đầu (kiểm tra trước khi BFS).",
              "beginWord === endWord → đề đảm bảo khác nhau, nhưng nếu cho phép thì trả về 1.",
              "wordList rỗng → trả về 0.",
              "Nhiều đường có cùng độ dài — BFS tự nhiên chọn bất kỳ đường nào ngắn nhất đầu tiên.",
              "wordList chứa beginWord — vô hại, vì beginWord đã được đánh dấu visited từ đầu.",
            ],
            vnNote:
              'Biến thể khó: "Word Ladder II" — liệt kê tất cả đường ngắn nhất (cần BFS để ghi layer + DFS để reconstruct path). Cây BFS ngầm định trong bài có chiều sâu = số bước biến đổi. Đây là bài HARD nổi tiếng — nắm vững BFS từng lớp trước khi thử biến thể.',
            relatedProblems: [
              "number-of-islands",
              "binary-tree-level-order-traversal",
            ],
            relatedQaSlugs: [
              "13005-khi-nao-dung-bfs-khi-nao-dfs",
              "13011-edge-case-nao-hay-miss-trong-phong-van-coding",
              "13012-cach-approach-1-bai-dsa-moi-gap-trong-phong-van",
            ],
          },
          sources: [
            {
              label: "NeetCode — Word Ladder (BFS Layer-by-Layer)",
              url: "https://www.youtube.com/watch?v=jF1z3c5zNuU",
              type: "video",
              lang: "en",
              note: "phút 0-18",
            },
            {
              label: "LeetCode — Word Ladder #127",
              url: "https://leetcode.com/problems/word-ladder/",
              type: "docs",
              lang: "en",
            },
            {
              label: "VisuAlgo — BFS/DFS visualization",
              url: "https://visualgo.net/en/dfsbfs",
              type: "visualizer",
              lang: "en",
            },
          ],
        },
];
