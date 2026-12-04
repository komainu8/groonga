window.BENCHMARK_DATA = {
  "lastUpdate": 1796384844295,
  "repoUrl": "https://github.com/komainu8/groonga",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ae9690c4ffada9d61739544eca145b275324cd48",
          "message": "cmake: suppress declaration-after-statement warning for BASE64\n\nWe got the following error when we built Groonga with MariaDB.\n\n```\n/home/runner/work/mroonga/mroonga/mariadb.build/_deps/base64-src/lib/arch/generic/64/enc_loop.c: In function ‘enc_loop_generic_64_inner’:\n/home/runner/work/mroonga/mroonga/mariadb.build/_deps/base64-src/lib/arch/generic/64/enc_loop.c:15:9: error: ISO C90 forbids mixed declarations and code [-Werror=declaration-after-statement]\n   15 |         const size_t index0 = (src >> 52) & 0xFFFU;\n      |         ^~~~~\n```\n\nWhen building Groonga with MariaDB, the bundled\nbase64 triggers `-Werror`.\n\nUpstream base64 doesn't use C99 or earlier standardeven. It is unlikely to change this style, so we suppress the warning by\nexplicitly passing -Wno-declaration-after-statement in Debug and RelWithDebInfo builds.",
          "timestamp": "2025-10-08T17:35:02+09:00",
          "tree_id": "6f1f760f4ae4fc7c910c24096b14d2fa3d165a7b",
          "url": "https://github.com/komainu8/groonga/commit/ae9690c4ffada9d61739544eca145b275324cd48"
        },
        "date": 1759913550670,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3572633420000102,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015270000000000172 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27486690799992175,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01584599999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015327127999853474,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039800000000000946 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015286741000068105,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004049999999999887 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4443382690000135,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001949999999998897 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23815077900007964,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00617600000000014 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13357999299978474,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00599199999999997 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016227916999923764,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001516999999999824 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01696356000002197,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014859999999998763 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06507653000005575,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007001000000000618 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07206497300001047,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006261000000000627 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018055802000162657,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015440000000001008 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.022018141000103242,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013890000000000846 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "4b701ab4338d97efd3dd66257ceafccf5903831c",
          "message": "doc install amazonlinux: Remove the install procudere of groonga-token-mecab package\n\nBecause we don't provide the groonga-token-mecab package in Amazon Linux 2023.",
          "timestamp": "2025-10-30T10:30:56+09:00",
          "tree_id": "1b2139f9e2511467888a169baf2c7124ba570259",
          "url": "https://github.com/komainu8/groonga/commit/4b701ab4338d97efd3dd66257ceafccf5903831c"
        },
        "date": 1761788348123,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3681819990000008,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.025034000000000126 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2722906189998753,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02172099999999974 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01775252999999566,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041500000000008197 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016096730000015214,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005219999999999114 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.8623132719999944,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00027500000000024727 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24607004400007781,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009311999999999793 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14339861700011625,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009819000000000105 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01676859800005559,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015929999999998723 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01818903200000932,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017370000000000163 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06549472700015713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008955000000000185 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.068631564000043,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008899000000000046 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0185491209998645,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019690000000000263 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02785123000001022,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017540000000001998 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c4b6255bcfbaf9446e811409e82cb7952f0c2974",
          "message": "doc install amazonlinux: Remove the install procudere of groonga-token-mecab package\n\nBecause we don't provide the groonga-token-mecab package in Amazon Linux 2023.",
          "timestamp": "2025-10-30T12:23:30+09:00",
          "tree_id": "f344b0013c07cf95871904673b638ba876fca603",
          "url": "https://github.com/komainu8/groonga/commit/c4b6255bcfbaf9446e811409e82cb7952f0c2974"
        },
        "date": 1761795144039,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39018794000003254,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022621000000000016 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27082273000004875,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015248000000000483 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015774080000028334,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004130000000004408 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015200653000022157,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039099999999989143 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.594965158999969,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015999999999996573 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23918751600001542,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00676699999999987 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1339176029998157,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006013000000000199 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.015846367999984068,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001473000000000002 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016672163999942313,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017420000000001323 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06228919900007668,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007421000000000483 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06361948200003553,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0070730000000002735 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017322299999989355,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017820000000000336 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017798862999882203,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001889999999999864 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "bde50ddc1dc7550ef4286de9ea8b42990866a71a",
          "message": "ci ubuntu: disable host name resolved",
          "timestamp": "2025-10-31T18:27:16+09:00",
          "tree_id": "b42cc72c3dd626425de707a7086ad7db2288a716",
          "url": "https://github.com/komainu8/groonga/commit/bde50ddc1dc7550ef4286de9ea8b42990866a71a"
        },
        "date": 1761903347921,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3723142909999524,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017519000000000284 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2796604139999772,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016786000000000384 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015385476000005838,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004059999999997399 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015576076999991528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004290000000000127 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5321045219999974,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001780000000003168 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23839684699993313,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008753000000000233 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13246199299993577,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0061859999999998305 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016139275999989877,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016270000000000173 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01692671299997528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017339999999996802 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06296678800009659,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007403000000000548 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06600492400013991,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008955000000000296 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017261247000078583,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017020000000000368 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02664233000001559,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016490000000004001 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9d1ff7ae3febe98473bba88a293aa6c76bfc8254",
          "message": "doc news: add 15.1.9 entry",
          "timestamp": "2025-11-04T11:38:08+09:00",
          "tree_id": "74e8f68f430b3ce1cd3220984e28acbf83d4bf2d",
          "url": "https://github.com/komainu8/groonga/commit/9d1ff7ae3febe98473bba88a293aa6c76bfc8254"
        },
        "date": 1762224305018,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3725608440000201,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017100999999999922 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2743854839999358,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013728999999999991 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015170415000056892,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003729999999998457 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01520935600001394,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00034999999999985043 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4583292070000198,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00031000000000003247 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24831121899995878,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007361999999999869 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1389857829999528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005338999999999899 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01694288400011601,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013819999999999666 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01687818300001709,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015289999999999748 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06743846099999473,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011850000000000166 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06286488699998927,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008279000000000009 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017220928000028835,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001505999999999813 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026356243000009272,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015030000000009203 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e04c6599a12438f82f0ad7e0e75e6463f82cdcf0",
          "message": "doc c-api: add the missing param\n\ngrn_tokenizer_build_func()'s parameter \"ctx\" is not documented.",
          "timestamp": "2025-11-04T11:55:21+09:00",
          "tree_id": "63f1b111c3553a9f33a3a5136fbd4e6f354c36cc",
          "url": "https://github.com/komainu8/groonga/commit/e04c6599a12438f82f0ad7e0e75e6463f82cdcf0"
        },
        "date": 1762225577752,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4019300969999904,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.021884999999999877 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.30364263299992444,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.021297999999999734 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015588328999967871,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003889999999995286 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015519410999957017,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003949999999998677 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5917603620000023,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015899999999968717 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24780654900013133,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007343000000000044 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14042733100001215,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006172000000000094 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016829775000076097,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016539999999999888 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016689038999970762,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015759999999997165 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06871464800002514,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008851000000000178 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06511821899999859,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008113000000000675 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01791201900005035,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014830000000000398 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017578791000005367,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001498999999999917 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "d28fd4cc998a385687a9913ea36c48707d3b3149",
          "message": "Fix a typo",
          "timestamp": "2025-11-05T15:30:14+09:00",
          "tree_id": "25d8af5dc0ea0f25431f2268a75b771aad891204",
          "url": "https://github.com/komainu8/groonga/commit/d28fd4cc998a385687a9913ea36c48707d3b3149"
        },
        "date": 1762324600671,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3690801860000761,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01629900000000005 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29576232299996263,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019308999999999743 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01565395099999023,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033700000000025376 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015372614999989764,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003260000000000485 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4721105209999905,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015600000000001724 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2484257810000372,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008201000000000097 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14230796200001805,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006906000000000162 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016713053999922067,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017870000000002328 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017374640000014097,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018920000000000048 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06957384400010369,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011249999999999982 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06686757800008536,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007538999999999713 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01734516299995903,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016520000000002366 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02754032000012785,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021440000000001735 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "47fd9ba2f60691eba56d3d467bf60c345b14d90c",
          "message": "Reproduce",
          "timestamp": "2025-11-05T21:55:30+09:00",
          "tree_id": "49713e9fbafdd0c53d975b7729f15714ffca2c96",
          "url": "https://github.com/komainu8/groonga/commit/47fd9ba2f60691eba56d3d467bf60c345b14d90c"
        },
        "date": 1762347767928,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37354574400001184,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016699000000000103 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27186316499995655,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013345999999999636 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01576696899991248,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004069999999996021 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015459438999982922,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004260000000000097 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4848109369999634,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015100000000006775 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2472489439999208,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00639799999999989 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1428619080000999,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006935999999999998 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016636795000010807,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014839999999998188 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016562537000027078,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014749999999999763 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06628020499994136,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006685000000000205 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06116522600012786,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006624000000000241 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01750368799997659,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015059999999998686 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.021138875000076496,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015779999999998573 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "55b86cf1396bd47f13b233d46cc330c2edf943da",
          "message": "Test",
          "timestamp": "2025-11-06T21:40:59+09:00",
          "tree_id": "15315987e8621fe2de7c9e0aad5e253abb4a2593",
          "url": "https://github.com/komainu8/groonga/commit/55b86cf1396bd47f13b233d46cc330c2edf943da"
        },
        "date": 1762433243098,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37370908599996255,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016194000000000014 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2754157310000096,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013634000000000396 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01584038499993312,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004499999999998672 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016209731999992982,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005840000000003065 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6960853369999995,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016299999999994097 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2523374190000709,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008950000000000527 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14530501700005516,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007875000000000382 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017755906999980198,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001846000000000153 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016555876999973407,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014990000000000836 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06642036300002019,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007392000000000287 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0655497800000262,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007728999999999764 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01821713700002192,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017100000000003501 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01792137800009641,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016459999999999253 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "3ab087f4be4cbc105105f0ed5656f2c2072261ae",
          "message": "doc install amazonlinux: Remove the install procudere of groonga-token-mecab package\n\nBecause we don't provide the groonga-token-mecab package in Amazon Linux 2023.",
          "timestamp": "2025-11-25T14:44:06+09:00",
          "tree_id": "ca7ffea6ce0338807194cd19b3df0224af02b29a",
          "url": "https://github.com/komainu8/groonga/commit/3ab087f4be4cbc105105f0ed5656f2c2072261ae"
        },
        "date": 1764049803226,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3507377990000009,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016349000000000127 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2617133369999465,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014028000000000235 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015286451999998008,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003570000000000517 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015023236999979872,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003839999999997179 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4415910569999824,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00023700000000001498 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22135210100003633,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0061160000000001075 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1316430500000365,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006309999999999705 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016530858999942666,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014240000000002306 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01667096599993556,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016539999999999888 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06036126099991179,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00651800000000019 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.060805009000034715,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006638000000000338 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018350249999969037,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015139999999997933 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01729807200013056,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016060000000003294 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0992f959d43988b5d8abff270d4c4231fe131c73",
          "message": "doc reference language_model_knn: add document for \"k\" option",
          "timestamp": "2025-11-27T15:01:14+09:00",
          "tree_id": "eab247410b5b8a8228565968862f5efecf982e5a",
          "url": "https://github.com/komainu8/groonga/commit/0992f959d43988b5d8abff270d4c4231fe131c73"
        },
        "date": 1764223693585,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3967687439998713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02243499999999979 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27160914200004527,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013006999999999602 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01550396999999748,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004389999999999672 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01971618199996783,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038899999999975066 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5698429239999996,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00026800000000012925 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24093133999997463,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006298999999999957 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14175040500003888,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006290999999999963 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01774103799994009,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0022419999999998275 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016796256000134235,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015190000000000758 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06270445199993446,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00912600000000012 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06192090899986624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006695999999999841 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0188033399999199,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018550000000004396 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025781886999936887,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001573999999999881 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9f8be3c7ea3fd0ea315e4763dd3079b5cde2f6b9",
          "message": "Add missing new example files",
          "timestamp": "2025-11-27T16:51:04+09:00",
          "tree_id": "cfaf3de9fb489754ac746ef267a117cb5f07a415",
          "url": "https://github.com/komainu8/groonga/commit/9f8be3c7ea3fd0ea315e4763dd3079b5cde2f6b9"
        },
        "date": 1764230095099,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3614357200000029,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015531000000000197 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.25237503199991806,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00965800000000007 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015412609999998494,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033500000000033503 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.013329638000044497,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00030100000000010674 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.8012411069999814,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016399999999994197 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21389480800002048,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008617999999999973 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12052645599999323,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006462999999999733 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016817496000015808,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012770000000001669 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.02322203599999284,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015209999999995644 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06677550999998516,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010234000000000111 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06060208600001715,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008017000000000565 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017348696999988533,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014700000000000685 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01521571800003585,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012760000000002492 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "b688eedd7c60b6e58f7cad25ad99b1c09f18a364",
          "message": "doc TokenLanguageModelKNN: add \"n_gpu_layers\" option",
          "timestamp": "2025-11-28T15:32:05+09:00",
          "tree_id": "ae505a4f862ac5a3b95b190eb9fd371e013bc879",
          "url": "https://github.com/komainu8/groonga/commit/b688eedd7c60b6e58f7cad25ad99b1c09f18a364"
        },
        "date": 1764312207729,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.360951438000086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018614999999999993 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2845683159999908,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018356999999999873 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015851121999958195,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044499999999980666 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015026890000058302,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003950000000004228 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6834589329999972,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016700000000022253 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2279545100000746,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008627999999999622 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13417431499993882,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007038000000000766 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017348441999956776,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002219999999999861 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016594828999927813,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015170000000001571 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0659594320000565,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008366999999999986 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0694532900000695,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009085999999999567 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017779255000050398,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017049999999998455 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024484261000111474,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017359999999994324 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "822ab84ed510dff7604ee410d96bca32efe99ca7",
          "message": "Update contents",
          "timestamp": "2025-11-28T18:30:51+09:00",
          "tree_id": "92b673af0848c4040d4ba711dcc5241410e4adc9",
          "url": "https://github.com/komainu8/groonga/commit/822ab84ed510dff7604ee410d96bca32efe99ca7"
        },
        "date": 1764324689269,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3560648530000776,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016687999999999897 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26690339199990376,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012713999999999837 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014996295000059945,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00034099999999995245 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015163656999902742,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003210000000004598 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5192035260000125,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016199999999982895 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22586684900005594,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007961000000000093 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13597667500005173,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00833599999999976 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017432853000002524,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018719999999999848 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016362404000119568,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001488999999999463 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06416037899992943,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006788000000000072 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06440290699998741,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006990000000000357 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018267841000010776,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016169999999999518 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017417131000001973,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015120000000000966 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "bc84badb17cfaf5e6313c6889f6181ace8e0fcde",
          "message": "doc news: update release date",
          "timestamp": "2025-12-02T14:45:00+09:00",
          "tree_id": "b750f6bdf33b6a130ca3a02692d148757d144fb8",
          "url": "https://github.com/komainu8/groonga/commit/bc84badb17cfaf5e6313c6889f6181ace8e0fcde"
        },
        "date": 1764654757497,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3688170750001518,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019658999999999982 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27700443100002303,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01591200000000023 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015301797000006445,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003789999999999072 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015291819000140094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036000000000036003 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5950145030000158,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015899999999982595 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22557633199994598,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007232999999999906 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13510616999991498,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006519999999999554 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01620110500005012,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016800000000001536 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01620377999995526,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001372000000000595 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06137596799999301,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007466000000000014 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06679007199994658,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0071240000000001025 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017649671000071976,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014650000000004104 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.020760453000036705,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015999999999999903 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "b1186d9f7a067fbd1e1437cd11150a48d8f493f5",
          "message": "Fix style",
          "timestamp": "2025-12-03T15:44:31+09:00",
          "tree_id": "05c9c0e81ef2ad67575025ae61e9cdc99d918dbc",
          "url": "https://github.com/komainu8/groonga/commit/b1186d9f7a067fbd1e1437cd11150a48d8f493f5"
        },
        "date": 1764744710694,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.34959213899998076,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016046999999999673 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.284131565999985,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017999999999999988 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015437599000051705,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003939999999997834 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015870497999969757,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043900000000005046 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6030123770000273,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00030999999999992145 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22721776399993132,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008789000000000033 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1351265310000258,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007468999999999906 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016492708999919614,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016410000000000036 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017620871999952215,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001718999999999804 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0639191409999853,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007379999999999415 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06625727900001266,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007777000000000006 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018044902999974965,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016149999999996167 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01791645400004427,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016530000000005707 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "cad547e80727c54704610b598e3fd2b61a8ed568",
          "message": "Fix style",
          "timestamp": "2025-12-03T16:32:11+09:00",
          "tree_id": "15f7a91ff38275a54b9d066956bb3611f8f11080",
          "url": "https://github.com/komainu8/groonga/commit/cad547e80727c54704610b598e3fd2b61a8ed568"
        },
        "date": 1764748077941,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35165688899996894,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016436000000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26481181500003004,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013363000000000153 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015152781999915987,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039999999999995595 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015224538999916604,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003600000000001935 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6923729600000001,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000296000000000074 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23042268099993635,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008627999999999775 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1360770539999976,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007090000000000207 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016976748999979918,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017099999999999338 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01683669600004123,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001728999999999925 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0633931219998658,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008072999999999872 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06389215099994772,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008289000000000601 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0174353929999711,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001577000000000689 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026145936000034453,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001467999999999442 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e5600c319307a5a106715518bc3de69c7977de02",
          "message": "Disable conversion warning",
          "timestamp": "2025-12-03T17:36:14+09:00",
          "tree_id": "0eba5a87083b0bc9ad5455c3b5fa3e3e968269be",
          "url": "https://github.com/komainu8/groonga/commit/e5600c319307a5a106715518bc3de69c7977de02"
        },
        "date": 1764751562445,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37988433800001076,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02224700000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28273313500000086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01798399999999993 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016267163000122764,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039900000000026026 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015385644999980741,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005030000000003088 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6801950839999904,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00036799999999992394 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22947564300011436,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010548000000000043 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13494139699997731,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0066869999999999985 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017437729999926432,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016790000000004301 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016945830999929967,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016290000000000748 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06390132600012066,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007745000000000141 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0684031660000528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008575999999999945 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01753851999995959,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015839999999992527 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.023281426000039573,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020879999999996735 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9faa7dea306d460bd02b5169c1b0ac16132bcd1b",
          "message": "Test",
          "timestamp": "2025-12-03T18:07:52+09:00",
          "tree_id": "1277b2d76589527416f3450075b4e02a772968e7",
          "url": "https://github.com/komainu8/groonga/commit/9faa7dea306d460bd02b5169c1b0ac16132bcd1b"
        },
        "date": 1764753813540,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3559990029999085,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017292999999999878 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2773424430001228,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015233000000000052 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016288485000018227,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003839999999997179 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01720536299995956,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004730000000000567 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5182283070000153,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00028099999999989245 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22855150799989588,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006717999999999974 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13506464900001447,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007348999999999994 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01697240199996486,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017550000000001176 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01636580700005652,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013950000000003127 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06244076600017934,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007607000000000003 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06231787000001532,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0073209999999998 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017921385000079226,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016790000000000138 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026090815000088696,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016990000000004502 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "452f962f32bb7279b6cd7f642485fa9a4925c82f",
          "message": "Suppress the conversion warning in GNU like C compiler",
          "timestamp": "2025-12-04T16:42:05+09:00",
          "tree_id": "2c88e3732110b70e72b37956d121ac37a3b380fc",
          "url": "https://github.com/komainu8/groonga/commit/452f962f32bb7279b6cd7f642485fa9a4925c82f"
        },
        "date": 1764834464466,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3642585860000622,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01799699999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2906211569999755,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019337000000000215 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015361358999939512,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003630000000003353 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014938458000017363,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000336000000000114 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3996597409999936,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00021200000000012875 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2330386940000153,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005324000000000051 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13349155599991036,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0048980000000002355 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017016930000067987,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016069999999997475 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016436943000087467,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014230000000001464 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060853764999933446,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007480999999999516 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06126621300006718,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007062999999999847 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01770332899997129,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001538999999999957 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01904600000005985,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013309999999999433 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "63949502a206b512f5aa7db10ea864d1681cfa75",
          "message": "Add tests for update",
          "timestamp": "2025-12-17T17:26:21+09:00",
          "tree_id": "d6acf3aedf7d0b6dee9df2b0ac25a2f30c76a41c",
          "url": "https://github.com/komainu8/groonga/commit/63949502a206b512f5aa7db10ea864d1681cfa75"
        },
        "date": 1765960414187,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35827998900003877,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018738000000000227 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2732568230001675,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017359999999999876 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015588698999977169,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004579999999994866 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015412620000006427,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003379999999999772 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.624567155999955,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017599999999978744 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22910320600010436,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011337999999999682 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13736613699984446,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007687999999999695 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01666625699999713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019100000000000783 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017568749000076878,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001896000000000314 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06431970399995635,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008091999999999766 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06445146200007912,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008109000000000005 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017328261999921324,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001573999999999881 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025905966000038916,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015970000000001539 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "29862d3527d5f95d6cb72d0b736816b06c9df235",
          "message": "doc news: add 15.2.2 entry",
          "timestamp": "2025-12-19T18:34:38+09:00",
          "tree_id": "850f5df64074586333f151a91e3f78551ef9b9cc",
          "url": "https://github.com/komainu8/groonga/commit/29862d3527d5f95d6cb72d0b736816b06c9df235"
        },
        "date": 1766137454952,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3494269179999492,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014036000000000284 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2642934339999101,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013036999999999965 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01473913699987861,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035799999999985843 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01330857399989327,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000365000000000254 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7103188639999871,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00014999999999995572 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2070745830001215,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009802999999999895 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.11931721199994172,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006944999999999604 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017837315999940984,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015499999999999403 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014766986999802612,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014560000000001239 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06564043800017316,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007183000000000293 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.060212507000073856,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007927000000000406 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017370779000088987,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001448999999999409 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.015471728999955303,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001467000000000565 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a6b930be892678b92d776681b95bc3baab4116b4",
          "message": "Remove a needless new line",
          "timestamp": "2025-12-24T14:53:55+09:00",
          "tree_id": "6be2001ff4d5896ac2c9973790c7f855f785a3a5",
          "url": "https://github.com/komainu8/groonga/commit/a6b930be892678b92d776681b95bc3baab4116b4"
        },
        "date": 1766556102274,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3619505620000325,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01838699999999996 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2877178390000381,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019597999999999866 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015487165000024561,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003649999999998099 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015020450000008623,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00045400000000039853 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4616192370000078,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015900000000007575 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2249421120000079,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005817999999999782 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13752205500000514,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006880999999999998 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016838863000003812,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001578999999999775 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016834130000006553,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001725999999999811 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06545807499992407,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008421999999999874 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06224385699997015,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008049999999999558 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017441442999967194,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015769999999994955 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017352320000014743,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015989999999996007 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c6bbc9abeb889dfda0b5bb83968a411a9600288e",
          "message": "language_model_knn test: increase the timeout period\n\nBecause language_model/options/k/minus/{one,three}.test may fail by\n\"column_create\" takes time.",
          "timestamp": "2026-01-14T12:11:46+09:00",
          "tree_id": "f4d9cfafe46b46f9ebb03b1a3cab77686fd82b53",
          "url": "https://github.com/komainu8/groonga/commit/c6bbc9abeb889dfda0b5bb83968a411a9600288e"
        },
        "date": 1768360974605,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38273147799986873,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022166999999999965 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26221832699997094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012838000000000266 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014918180999984543,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000352000000000241 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015239316000020153,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037300000000017874 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.382313937000049,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000403000000000181 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22794857399992452,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007379000000000149 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13472485199997664,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005734000000000045 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01704268700001421,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015229999999999966 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016412758000001304,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014490000000003112 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06265867799999114,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007193000000000449 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06477663200001871,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006161000000000083 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017611302000034357,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015299999999998093 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02601036999999451,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001455000000000345 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "4f220610dcdb6bc330de8d6519914a9165422de4",
          "message": "language_model_knn test: increase the timeout period\n\nBecause language_model/options/k/minus/{one,three}.test may fail by\n\"column_create\" takes time.",
          "timestamp": "2026-01-14T13:50:15+09:00",
          "tree_id": "ea4355ab642978b5ee1d053170920f45d802ae85",
          "url": "https://github.com/komainu8/groonga/commit/4f220610dcdb6bc330de8d6519914a9165422de4"
        },
        "date": 1768366467719,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3824824440000043,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.023150999999999977 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2621226550000415,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013483999999999746 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015635408999969513,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042500000000034177 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015143501000011383,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003320000000005263 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4895289460000072,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003269999999997719 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2292074340000454,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008678000000000019 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13920197099997722,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007138000000000144 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016250587000001815,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015240000000001364 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016404113999954006,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015019999999997258 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06321392100005596,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007221999999999687 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06635130199993,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008477000000000234 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01740785199996253,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014300000000000979 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02639126399998304,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016410000000002534 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "d1294407a17da4257d3805edcaf3936746c361d3",
          "message": "add read-timeout\n\nBecause \"column_create\"’s response can be slow.",
          "timestamp": "2026-01-14T15:38:10+09:00",
          "tree_id": "7af56e96c828fe12fe90838eb38de0a8e1d4df7a",
          "url": "https://github.com/komainu8/groonga/commit/d1294407a17da4257d3805edcaf3936746c361d3"
        },
        "date": 1768373030243,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3726511179999932,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.023023999999999767 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2690961819999984,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01412700000000025 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014728507000000945,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039300000000030977 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015146117999989883,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003949999999999232 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.378917735000016,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015099999999998448 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22385049599995455,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0053620000000002 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13632991199997946,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005914000000000252 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01625840100007281,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014690000000000258 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016348128000061024,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015189999999999926 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06322839900019517,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006062999999999777 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06290354299977707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0065890000000002336 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01704334599997992,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001513999999999599 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.0171820749999938,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014559999999999296 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "167598adbfc5b40c4b25daee3bcdc54ad5125a2a",
          "message": "language_model_knn test: use more suitable sample data\n\nIn using current data, the order of search results to change depending on precision of language model.\nSo, we modify to use less relevant data.\n\nIf the problem is no solved even if we apply this modification,\nwe load all same data into Data table\nBecause the purpose of these tests is to confirm the number of hit.",
          "timestamp": "2026-01-15T11:15:29+09:00",
          "tree_id": "16a8059caf6108c591403f3594b80358f158998e",
          "url": "https://github.com/komainu8/groonga/commit/167598adbfc5b40c4b25daee3bcdc54ad5125a2a"
        },
        "date": 1768445602049,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3514224840001816,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01382899999999991 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.25426509699991584,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01167099999999971 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01637787299989668,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004659999999996195 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.009116138999843315,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004189999999999472 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.900157222999951,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017500000000014726 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.20662248100006764,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007060000000000025 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.11727983100001893,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005796999999999886 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017927413000052184,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001372000000000026 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014220431000012468,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0011890000000003842 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05957526100007726,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0069340000000000165 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05640722299983736,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007864999999999997 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018243928999822856,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001445000000000099 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.014916008999989572,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001306999999999739 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "189ff3c96d87c8807fd83288acb41cbb1ac9fa16",
          "message": "language_model_knn test: use more suitable sample data\n\nIn using current data, the order of search results to change depending on precision of language model.\nSo, we modify to use less relevant data.\n\nIf the problem is no solved even if we apply this modification,\nwe load all same data into Data table\nBecause the purpose of these tests is to confirm the number of hit.",
          "timestamp": "2026-01-15T14:10:50+09:00",
          "tree_id": "d9088237c4e346e5190fea77d71a39772b26838c",
          "url": "https://github.com/komainu8/groonga/commit/189ff3c96d87c8807fd83288acb41cbb1ac9fa16"
        },
        "date": 1768454089930,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37571404799996344,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02222200000000024 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28453000299992937,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017895000000000078 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015301432000001114,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000457000000000124 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.024589760000026217,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041200000000007897 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7967423749999512,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00038599999999999746 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2269127459999254,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006152999999999978 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1344892980001191,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005611999999999867 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01642106099995999,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014569999999999583 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01652806099997406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014249999999997875 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06450350100016067,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007262999999999659 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06558017099996505,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007465999999999806 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017205549999914638,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016400000000000858 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026538688999949045,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018010000000004134 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9a42ad27a44dcbf549225e3fc808e16fe1f00685",
          "message": "arch-linux: Update to 15.2.3",
          "timestamp": "2026-01-15T18:48:15+09:00",
          "tree_id": "d9590286769f01d074218f3bf2f2b2a4d311e4c6",
          "url": "https://github.com/komainu8/groonga/commit/9a42ad27a44dcbf549225e3fc808e16fe1f00685"
        },
        "date": 1768470897990,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3589903529999674,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01757100000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2630420030000664,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012654999999999694 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015557908000005227,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004580000000000417 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02437327499995945,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004119999999996904 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5093932629999927,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00032400000000024076 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22806062000000793,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006507000000000096 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13643931600006454,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005576000000000164 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016420597999911024,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015769999999999396 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016584472999966238,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001550999999999858 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.061554671000067174,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008038999999999838 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06770030900008805,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007872000000000073 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01819314099998337,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017569999999998143 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01735333900006708,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017000000000003124 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0fade75908510c09b92ddcab8cd645d30bf6b341",
          "message": "doc news: add 15.2.4 entry",
          "timestamp": "2026-01-20T10:01:36+09:00",
          "tree_id": "cfd30fc2bd91bd0a1537fae9bdd33eeb77fbb81b",
          "url": "https://github.com/komainu8/groonga/commit/0fade75908510c09b92ddcab8cd645d30bf6b341"
        },
        "date": 1768871643058,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37999779199992645,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019572999999999674 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2660127100000409,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013383000000000034 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015709283999967738,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004059999999999342 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01524215099993853,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005700000000001815 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6012808780000114,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017100000000014326 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2434428819999539,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008169999999999983 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13740835300006893,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006336999999999926 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016815006999991056,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016619999999998858 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.0165560270000924,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016070000000003581 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06300449099990146,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007324000000000275 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06601992500020515,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00728999999999988 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017599141999994572,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016750000000002596 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.019921542000020054,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018370000000000886 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "8bcb2ae2f96d34bdcb5dfef232324cf832f9e1f5",
          "message": "test: Add tests for OpenZL compression and decompression",
          "timestamp": "2026-01-27T16:04:30+09:00",
          "tree_id": "25b8d8535f7ccc1fe20d9d4e89ebbacf7a75a35e",
          "url": "https://github.com/komainu8/groonga/commit/8bcb2ae2f96d34bdcb5dfef232324cf832f9e1f5"
        },
        "date": 1769498330359,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38497509299998,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019404000000000143 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2691676769998139,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01335700000000023 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01576641299993753,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004019999999998469 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015251101999865568,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003800000000000747 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4301398769999878,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015599999999998948 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2393915539998943,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005791000000000018 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13503130799995233,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005432999999999799 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016108550000126343,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014389999999998015 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016361295000024256,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014480000000002546 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06229030700023941,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006782000000000288 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06533267199984039,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006530999999999648 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01712679400009165,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001527000000000056 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02590082300002905,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014949999999997188 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a1de2bbfdd6d9506162f0821f30178925f15bf17",
          "message": "Fix grammar error",
          "timestamp": "2026-01-28T17:08:43+09:00",
          "tree_id": "3bf7f00a450702fdcc278435842ad3efbcb4d4c5",
          "url": "https://github.com/komainu8/groonga/commit/a1de2bbfdd6d9506162f0821f30178925f15bf17"
        },
        "date": 1769587977706,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3706620759999453,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016271000000000008 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27471510200004445,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014855999999999758 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014838142000002108,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038400000000013423 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.024262710999977344,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040999999999996595 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.572326543999992,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00037299999999992894 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24214183099999786,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006957000000000088 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13731193999998936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005950999999999984 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01681808500001125,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014560000000000684 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016860575000066547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015999999999999348 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06179426799997145,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00688199999999993 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06473399899999777,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007838999999999402 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.016789590999991333,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015530000000002764 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017058157000008123,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015300000000003366 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a5d0e30d917a35781c7ea4ff31b273c1d46d35d5",
          "message": "Implement compression process using OpenZL",
          "timestamp": "2026-01-28T17:36:20+09:00",
          "tree_id": "d488ed8b01bb887490b6e6a80ead2fe6be032ae8",
          "url": "https://github.com/komainu8/groonga/commit/a5d0e30d917a35781c7ea4ff31b273c1d46d35d5"
        },
        "date": 1769590077194,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3820062829999529,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020376999999999867 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2726289500000405,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016056000000000015 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01521000599996114,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036999999999973165 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01540362999998024,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042599999999998195 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.670565726999996,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001619999999998012 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23979705699997567,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008377000000000023 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13938909999995985,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007451999999999459 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01685850199999095,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016290000000001026 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01676249000001917,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016979999999994222 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06564979600000242,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007283999999999763 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0672063140000887,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009413999999999645 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01698225399997,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015859999999999763 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.0171675699999696,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016340000000001909 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "70536f9a134bf94d3d091bc41ca0ffc5440e2ec4",
          "message": "Fix style",
          "timestamp": "2026-01-29T10:39:46+09:00",
          "tree_id": "5f93d697a85a2412f9a2648b96e0d68a734ab372",
          "url": "https://github.com/komainu8/groonga/commit/70536f9a134bf94d3d091bc41ca0ffc5440e2ec4"
        },
        "date": 1769651010783,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3442437279999808,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013519999999999949 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2489360399999896,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010365999999999903 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.0154054170000677,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003529999999997979 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.024877043999936177,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037600000000037603 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7510915149999846,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003310000000000257 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2126010499999893,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0098420000000001 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1189385910001306,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007277000000000075 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016412280000054125,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014350000000002694 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014451846000042678,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013519999999997978 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.061307292999970286,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007066999999999948 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06016862699993908,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00875199999999994 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018080594999958066,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013980000000002601 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.014879431999986537,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014909999999999923 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f831acf2a157f6ea15842b80269ba03aae20db14",
          "message": "Add missing error handling",
          "timestamp": "2026-01-29T11:57:32+09:00",
          "tree_id": "6e2a3abbd4f58c3a2964ca487ba8a4546d4ac4da",
          "url": "https://github.com/komainu8/groonga/commit/f831acf2a157f6ea15842b80269ba03aae20db14"
        },
        "date": 1769655700436,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35257676600002696,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01584900000000014 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29331697200007056,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020203000000000138 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015073308000012275,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003789999999999072 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015186889999995401,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039799999999989844 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4383097509999914,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017499999999995297 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22823650099999782,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007391000000000064 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1386978220000401,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006089999999999984 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016492655000007517,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015859999999998653 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016338449000016908,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014359999999999096 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.061788894000073924,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006742999999999874 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0654096610000181,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006919000000000286 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01732888099999741,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013509999999997413 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026145491999983506,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001440000000000552 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ce3ced95037f928535a5319cb77daeb1286025be",
          "message": "Use more suitable variable name",
          "timestamp": "2026-01-29T11:58:33+09:00",
          "tree_id": "39571c0bac2682114f5eacc53e8f3c53782236ef",
          "url": "https://github.com/komainu8/groonga/commit/ce3ced95037f928535a5319cb77daeb1286025be"
        },
        "date": 1769655960312,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35233640999993554,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015948000000000406 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2666669870000362,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013164000000000148 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015903990999987627,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042700000000009397 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014920035000017151,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035800000000021925 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4762805359999902,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015999999999996573 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22955081699996072,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0065699999999997705 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13622946299994965,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005687000000000053 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017817295999975613,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001591000000000009 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016613879999994197,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016079999999998873 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06273436199998628,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008807999999999983 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06301005699998541,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007296000000000025 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017901424999990923,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016019999999989931 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01772076000000311,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016289999999999916 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "444909721b792cae7410a2fd44789f28cca89433",
          "message": "Update processing order to easy to read",
          "timestamp": "2026-01-29T11:59:02+09:00",
          "tree_id": "648a811790662656ffe0dcc59a0fdff6711477ac",
          "url": "https://github.com/komainu8/groonga/commit/444909721b792cae7410a2fd44789f28cca89433"
        },
        "date": 1769656176408,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3787852329999737,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018483 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.25993814800000337,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013008999999999826 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01554163499997685,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004100000000000492 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015095323000025473,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040600000000032277 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.461566973999993,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015799999999999148 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.240098901000124,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006437999999999902 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1353703469999914,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005256000000000066 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016543510999952105,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014610000000001289 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016856425000014497,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001488000000000822 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06009633699994765,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006534000000000234 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06324249300007523,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007491999999999971 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01812735500004692,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001615000000000616 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026705717000027107,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016940000000001676 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a6e65c2dcbeb8be401188dab91d7480e4f171834",
          "message": "Add missing compressed value size",
          "timestamp": "2026-01-29T12:00:50+09:00",
          "tree_id": "ed79e2cf78d7007526820f519a88c5a5d5e6408a",
          "url": "https://github.com/komainu8/groonga/commit/a6e65c2dcbeb8be401188dab91d7480e4f171834"
        },
        "date": 1769656617013,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3863977880000391,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0215160000000002 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26875078800003394,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013887000000000232 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.0155765830000405,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000496000000000274 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015340619999989258,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040400000000015424 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.808161934999987,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001670000000001115 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23428637000003505,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010308000000000317 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13837718899998208,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006450000000000122 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01678522400001725,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015739999999998533 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016726623999971935,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001591999999999677 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06405451599999878,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007616999999999929 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06677250699999604,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008189999999999975 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017612486000018635,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017999999999999128 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026638257000001886,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017199999999996107 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "6521f183f0acbedd86a491e2f6542f32401b7b3a",
          "message": "Add missing free of compressed_value",
          "timestamp": "2026-01-29T18:12:12+09:00",
          "tree_id": "d85bfd35939fd5dec8aec90374469376657bf431",
          "url": "https://github.com/komainu8/groonga/commit/6521f183f0acbedd86a491e2f6542f32401b7b3a"
        },
        "date": 1769678540347,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3456001269999547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014716999999999786 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2554914839998901,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011375000000000024 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016086671999971713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041399999999991444 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014753866999967613,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004670000000004393 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.924353050000036,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018399999999990646 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21220959900006164,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008818000000000145 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12199818199997026,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008735999999999952 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.018491667000034795,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018549999999999817 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.015936581000119077,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015150000000001274 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06516434399998161,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007714999999999653 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06286027999988164,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008801000000000253 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01892940900006579,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016139999999999904 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.029457476999994014,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018749999999994604 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f108be53a1cc1d43138c4449b76d946b5518c2d0",
          "message": "Fix an incorrect placed declaration",
          "timestamp": "2026-01-30T15:01:53+09:00",
          "tree_id": "50ab40c254880104bcaaa47f5c67ecb201413591",
          "url": "https://github.com/komainu8/groonga/commit/f108be53a1cc1d43138c4449b76d946b5518c2d0"
        },
        "date": 1769753386160,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35974500299988676,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01725600000000009 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28260071800013975,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016049000000000174 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01540845600004559,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033500000000008523 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01506565900001533,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003929999999998379 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7845781370000395,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00014700000000006375 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23038014899998416,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00867400000000007 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13776946799998768,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006911999999999696 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.0161727269999119,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013949999999999796 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016372889999956897,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014499999999995072 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060799953000014284,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00671199999999951 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0626708939999503,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007415000000000643 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017572955999980877,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016229999999999856 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.030193308000036723,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017210000000005 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f09daac08b0e66a3047c097773c8672c3f9b520b",
          "message": "Disable OpenZL in MinGW\n\nDuplicate zstd definition during linkage as below.\n\n```\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_compressBound':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:72: multiple definition of `ZSTD_compressBound'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000326.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_compressCCtx':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:5491: multiple definition of `ZSTD_compressCCtx'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000327.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_createCCtx':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:98: multiple definition of `ZSTD_createCCtx'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000349.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_freeCCtx':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:182: multiple definition of `ZSTD_freeCCtx'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000409.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_compressStream2':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:6451: multiple definition of `ZSTD_compressStream2'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000337.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_decompress.c.obj): in function `ZSTD_decompress':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/decompress/zstd_decompress.c:1204: multiple definition of `ZSTD_decompress'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000372.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_common.c.obj): in function `ERR_isError':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/common/error_private.h:52: multiple definition of `ZSTD_isError'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000458.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_common.c.obj): in function `ZSTD_getErrorName':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/common/zstd_common.c:40: multiple definition of `ZSTD_getErrorName'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000430.o):(.text+0x0): first defined here\ncollect2.exe: error: ld returned 1 exit status\n```",
          "timestamp": "2026-01-30T16:30:13+09:00",
          "tree_id": "7d2fa9b31702a9ab4f2103ddc788b94438b8bccf",
          "url": "https://github.com/komainu8/groonga/commit/f09daac08b0e66a3047c097773c8672c3f9b520b"
        },
        "date": 1769758480381,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3541352070000414,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015447000000000002 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2509383379999406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009916000000000189 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01575623199997267,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00031499999999973216 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.019680753000017148,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043600000000010297 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6534969969999906,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016700000000000048 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.20913551999998958,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008521999999999932 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1200616400000456,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007130000000000275 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016123840999966887,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013570000000001498 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014347563000001173,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012719999999999815 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06447546300003637,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006999000000000477 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0600688479999576,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007561999999999999 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017321756000001187,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012739999999995533 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01510691300001099,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013909999999993095 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ee9267c3ee4ddbaf7d42a6a49a73160efd077395",
          "message": "Disable OpenZL in MinGW\n\nDuplicate zstd definition during linkage as below.\n\n```\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_compressBound':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:72: multiple definition of `ZSTD_compressBound'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000326.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_compressCCtx':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:5491: multiple definition of `ZSTD_compressCCtx'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000327.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_createCCtx':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:98: multiple definition of `ZSTD_createCCtx'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000349.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_freeCCtx':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:182: multiple definition of `ZSTD_freeCCtx'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000409.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_compress.c.obj): in function `ZSTD_compressStream2':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/compress/zstd_compress.c:6451: multiple definition of `ZSTD_compressStream2'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000337.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_decompress.c.obj): in function `ZSTD_decompress':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/decompress/zstd_decompress.c:1204: multiple definition of `ZSTD_decompress'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000372.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_common.c.obj): in function `ERR_isError':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/common/error_private.h:52: multiple definition of `ZSTD_isError'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000458.o):(.text+0x0): first defined here\nD:/a/_temp/msys64/ucrt64/bin/../lib/gcc/x86_64-w64-mingw32/15.2.0/../../../../x86_64-w64-mingw32/bin/ld.exe: _deps/openzl-build/zstd_build/lib/libzstd.a(zstd_common.c.obj): in function `ZSTD_getErrorName':\nD:/a/groonga/groonga/ci/msys2/src/build-x86_64/_deps/openzl-src/deps/zstd/lib/common/zstd_common.c:40: multiple definition of `ZSTD_getErrorName'; D:/a/_temp/msys64/ucrt64/lib/libzstd.dll.a(libzstd_dll_d000430.o):(.text+0x0): first defined here\ncollect2.exe: error: ld returned 1 exit status\n```",
          "timestamp": "2026-02-02T11:22:06+09:00",
          "tree_id": "504282ea36cb8f4be8232f66a9d9ef536184d885",
          "url": "https://github.com/komainu8/groonga/commit/ee9267c3ee4ddbaf7d42a6a49a73160efd077395"
        },
        "date": 1769999215757,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3936556209999367,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01867600000000011 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2692383319999294,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01325800000000013 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015933612000026187,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038299999999980017 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015312279999989187,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003479999999999872 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5184087680000289,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015700000000001824 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25129661599999054,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006044999999999898 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.134456436999983,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005877999999999717 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017039951000015208,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015199999999999936 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.0163033069999301,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014570000000000138 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05983599899980163,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006680000000000436 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06351564399989229,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00639300000000062 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017304152000065187,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017300000000001758 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02619207399999368,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001435999999999965 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c1e3b149beb5e36bc2d0bb8514795fc41e741f78",
          "message": "Remove needless newlines",
          "timestamp": "2026-02-02T14:49:09+09:00",
          "tree_id": "bd242859f91798b3e12b1b628e90a18b88f5d214",
          "url": "https://github.com/komainu8/groonga/commit/c1e3b149beb5e36bc2d0bb8514795fc41e741f78"
        },
        "date": 1770011566026,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.393971433000047,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019266999999999937 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.298716082000027,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.021049000000000068 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015723941000004515,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003979999999996764 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.024417780999982597,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043100000000029226 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5242233519999786,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00039900000000001046 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24983450700003118,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007231000000000307 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13603360900000894,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00618000000000038 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017010155999997778,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017080000000001816 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016956603000011228,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001976000000000172 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06031534800004579,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007045999999999858 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06352102600001786,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006894000000000011 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01759193100002676,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018239999999993262 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026352729000024055,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015690000000002646 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "8617e933cd80265821446b492c31c06f8697bd34",
          "message": "Add a missing error handling",
          "timestamp": "2026-02-02T15:03:31+09:00",
          "tree_id": "9c1986035cd84a724636a53d86f5682cc257ca6b",
          "url": "https://github.com/komainu8/groonga/commit/8617e933cd80265821446b492c31c06f8697bd34"
        },
        "date": 1770013353404,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35643612100000155,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015624999999999944 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27802248800003326,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01744199999999993 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015379122999945594,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000348000000000237 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015025391000023092,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004149999999997489 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5353133189999824,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00036799999999997945 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22960025299997255,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007008000000000153 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13575551500002803,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006287000000000126 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016588114999990466,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013970000000001759 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016690803999978243,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014619999999999633 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05868386899999223,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007386000000000212 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06113216800000032,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007608000000000614 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017265354999977944,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015439999999995457 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026399569000034262,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018249999999993272 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "fcd57c00d773420ed2687e8055a1947f4957904e",
          "message": "Don't use goto",
          "timestamp": "2026-02-02T16:33:24+09:00",
          "tree_id": "009fdafb79d61d4179d8da75a51e328fc60143d4",
          "url": "https://github.com/komainu8/groonga/commit/fcd57c00d773420ed2687e8055a1947f4957904e"
        },
        "date": 1770018020949,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3868945590000976,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022201000000000096 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26252100000010614,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013087999999999989 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015787522000096033,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004129999999997469 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015140725000037492,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003470000000005413 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5692133940000303,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00026499999999987645 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23887428000000455,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010618999999999865 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14219879399990987,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006945000000000229 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016706367999972827,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001560999999999979 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016696637999984887,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015720000000003231 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06418243899986464,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007802000000000253 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06713199700016048,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0075850000000005635 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0182220880000159,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017470000000004149 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01708899499999461,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013420000000007037 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ecc3c806ffbc8e05cd80df2eca2344edba30c078",
          "message": "Remove a needless error handling",
          "timestamp": "2026-02-03T12:42:43+09:00",
          "tree_id": "89a146f7e606b96a66799102d253981911d3ef33",
          "url": "https://github.com/komainu8/groonga/commit/ecc3c806ffbc8e05cd80df2eca2344edba30c078"
        },
        "date": 1770090595289,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3609501870000713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016800999999999428 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26254711199987923,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012784000000000184 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01582351700005802,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003899999999996129 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01573547000009512,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003799999999999082 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5480333750000455,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00043499999999979666 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23477517400021952,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0069249999999999035 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13731810300009784,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0055070000000001645 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01646736700024576,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015979999999999328 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016544961999898078,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015580000000001148 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06349856299993917,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006836000000000231 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06530516999998781,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007170999999999927 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018018027000039183,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016280000000001293 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017429122999942592,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016629999999999423 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ef272a031d5811a3965015a9f7f8119f2992dbb8",
          "message": "Use more suitable variable name",
          "timestamp": "2026-02-03T12:54:22+09:00",
          "tree_id": "80e782cf9815b40bd17228f16dbd5fa0845fdaee",
          "url": "https://github.com/komainu8/groonga/commit/ef272a031d5811a3965015a9f7f8119f2992dbb8"
        },
        "date": 1770091143523,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3706987799999979,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018917999999999977 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2640019820000248,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013475000000000209 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014915219000044999,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039599999999989643 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014816750000022694,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003519999999996859 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4372204029999693,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003120000000000067 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23260130800002798,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006387999999999963 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13255074099998865,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0050240000000001395 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01711483400003999,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015390000000001791 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01634884600002806,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014839999999999298 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06321829300003401,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006313000000000041 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06297917400007691,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0076779999999995185 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017224637000026632,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015959999999993757 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01721632100009174,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016290000000001026 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4a2cbe053d41b39cdb5c3f86e736eae4781eb01c",
          "message": "Use upper case\n\nCo-authored-by: Sutou Kouhei <kou@cozmixng.org>",
          "timestamp": "2026-02-03T12:55:31+09:00",
          "tree_id": "e2ce2289d44c0764953c96a99f4b79766b799f96",
          "url": "https://github.com/komainu8/groonga/commit/4a2cbe053d41b39cdb5c3f86e736eae4781eb01c"
        },
        "date": 1770091188830,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36464129999995976,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01767700000000011 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2924063819999958,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0202169999999999 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01518396700004132,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003799999999998249 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01565683500001569,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040400000000007097 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4321076869999843,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00026899999999999147 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2349369410000577,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007572999999999996 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13591021600007025,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005439999999999778 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016242314000010083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001513999999999821 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01663120699998899,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001479000000000008 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05836099099991543,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006551999999999725 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.061260948000040116,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007334999999999869 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01781515199985506,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017319999999995117 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025802650999935395,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00135399999999955 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6af921688a5fd4e63f9a2699302211b68d7124a",
          "message": "Use more suitable error message\n\nCo-authored-by: Sutou Kouhei <kou@cozmixng.org>",
          "timestamp": "2026-02-03T12:55:57+09:00",
          "tree_id": "c9518614645c8936b7409dffb7e7549076be6531",
          "url": "https://github.com/komainu8/groonga/commit/e6af921688a5fd4e63f9a2699302211b68d7124a"
        },
        "date": 1770091430588,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3712464590000195,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019275000000000153 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26300691900001993,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013427000000000078 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015920308999966437,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003619999999999457 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015915690999918297,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003450000000004838 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.699981806999972,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00033100000000008123 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2370506369999248,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006400000000000017 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.135580682000068,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005832999999999755 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017191106999973726,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013620000000001686 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016883822000067994,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014250000000001484 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06686483599997928,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008182000000000023 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06968089399993005,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010051999999999811 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01805421699998533,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016400000000001969 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02343841999987717,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017229999999997525 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9683527419051d066d34dbdbf7daf157b9f5421b",
          "message": "doc news: add 16.0.0 entry",
          "timestamp": "2026-02-05T16:50:35+09:00",
          "tree_id": "ac46a7231d31bf41b0d92e8e10e2f67f68ae2bec",
          "url": "https://github.com/komainu8/groonga/commit/9683527419051d066d34dbdbf7daf157b9f5421b"
        },
        "date": 1770278726714,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37614661300000307,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02069899999999983 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26879947299994456,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015047999999999784 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015960311999947407,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003730000000004008 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015599583999971856,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033800000000025476 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.613705035999999,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003929999999999767 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2336880959999803,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009044999999999831 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13773935400001847,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006726000000000093 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01711302399996839,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016850000000002419 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016818924000062907,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001550999999999969 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06471730300006584,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008654000000000037 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06717996300000095,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008123999999999632 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017810101000009126,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017530000000003099 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017937599999982012,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017830000000000068 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "7cfa8b4aa2d73179db5cc1aaceaeb56ba319fdf0",
          "message": "Compress and decompress only body",
          "timestamp": "2026-02-05T17:59:35+09:00",
          "tree_id": "7491255dcd79c0dcafd09467e5e122ca760cd5aa",
          "url": "https://github.com/komainu8/groonga/commit/7cfa8b4aa2d73179db5cc1aaceaeb56ba319fdf0"
        },
        "date": 1770282632835,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4056280400000105,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.023542999999999897 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27293292199988173,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015312000000000214 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015262065999991137,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037499999999993094 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015386190000015176,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041099999999991144 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5427484449999724,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003210000000002933 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24422063899993418,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00750699999999993 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13591793500000904,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006433000000000161 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016428986999983408,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015899999999998138 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01703417900000659,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016259999999995722 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06226184200005491,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008181999999999578 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06995911999985083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007405999999999552 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018128804999946624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017680000000002138 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.010478192999983094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014879999999995452 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a248481bd6e572e5cf77ce46e72219b941cadc92",
          "message": "Use ZL_CCtx_compressMultiTypedRef/ZL_DCtx_decompressMultiTBuffer",
          "timestamp": "2026-02-06T18:00:34+09:00",
          "tree_id": "0717702ee1230a5f2cbd6ec6a5a0787c7feb0709",
          "url": "https://github.com/komainu8/groonga/commit/a248481bd6e572e5cf77ce46e72219b941cadc92"
        },
        "date": 1770368709276,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36561285900006624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016085999999999934 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2896444939999583,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020055000000000184 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015727116999983082,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038699999999999846 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015163834000020415,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003499999999991843 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.459863103000032,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00024899999999991596 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2365901020000365,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007208000000000006 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13362719100007325,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006438999999999667 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01651080300001695,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014730000000002796 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01670432299994218,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015129999999998756 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0606627900000376,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007703999999999586 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06055356700005632,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007175999999998878 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017239562999975533,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001404000000000405 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017010825000056684,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014720000000005007 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "3668399a57e6c7cbadb192ccc53c55e64b1a3ea3",
          "message": "Use ZL_CCtx_compressMultiTypedRef/ZL_DCtx_decompressMultiTBuffer",
          "timestamp": "2026-02-12T14:04:49+09:00",
          "tree_id": "bf19f8123c77341294cfbfee6cbaa05e23e1ee3c",
          "url": "https://github.com/komainu8/groonga/commit/3668399a57e6c7cbadb192ccc53c55e64b1a3ea3"
        },
        "date": 1770873295229,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3656900650000239,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01657699999999987 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26188455699991664,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012907999999999725 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015675958000031187,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004099999999997994 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.023230269000009685,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004279999999996509 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4355209189999982,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003959999999998409 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23653981899997234,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00710900000000006 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13250083600001972,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005850999999999856 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016639840000095774,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017449999999999966 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016757047999988117,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016210000000002611 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06212879000003113,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008486999999999967 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06580706800008329,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007248999999999423 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017758723999975246,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015809999999998048 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026502608000100736,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001557999999999421 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "6d0bb7492d2e727e3ebe00183df9a080f509d8af",
          "message": "Fix wrong condition",
          "timestamp": "2026-02-12T14:15:06+09:00",
          "tree_id": "a167fe77b4ed7d475b7a1722d3d447faa50f1b14",
          "url": "https://github.com/komainu8/groonga/commit/6d0bb7492d2e727e3ebe00183df9a080f509d8af"
        },
        "date": 1770873927083,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38477493300001697,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020609000000000155 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28621508899999526,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01890899999999973 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.0161568910000085,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035900000000022025 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.017830093999975816,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00047699999999983866 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.77185144500001,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00034599999999995745 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24024407999999653,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008218999999999893 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14045993100000942,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007226000000000066 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01675283500000546,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016800000000001536 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016958046000013383,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015029999999998933 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06486102099995605,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007905000000000023 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06595844599988254,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008941000000000393 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017849418000025707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002083000000000279 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018415501999982098,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019589999999996555 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "850c5bfe7b766177776ce6957d139abee4a43331",
          "message": "Fix illegal access",
          "timestamp": "2026-02-12T14:17:17+09:00",
          "tree_id": "1c2a95aea35a7798cb11c658937555c534b072e1",
          "url": "https://github.com/komainu8/groonga/commit/850c5bfe7b766177776ce6957d139abee4a43331"
        },
        "date": 1770874365562,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37188853600000016,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018580999999999903 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2776459559999864,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01606099999999966 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01534651299999723,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003670000000000062 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.020881616999986363,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039299999999964363 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4987781730000052,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00041200000000002346 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23440880499998684,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006326999999999999 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.136170189999973,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005706999999999629 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01617048299999624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001605000000000023 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016648154000023396,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015600000000000336 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06256602199999861,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007490999999999914 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06260876299998586,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008202000000000043 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017251071999993428,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014700000000000546 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017245371000029763,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015030000000000043 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "2e78917658a13e27fac323f13045c8ee8c9d0d12",
          "message": "Add missing free",
          "timestamp": "2026-02-12T14:20:13+09:00",
          "tree_id": "836e8e74904ad693662b16084b312cd34f81a000",
          "url": "https://github.com/komainu8/groonga/commit/2e78917658a13e27fac323f13045c8ee8c9d0d12"
        },
        "date": 1770874587987,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3683585679999908,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01760600000000015 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2626572529999862,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012847000000000192 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015217744000011635,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003959999999998409 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014948252000010598,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035100000000021225 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4506789389999994,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003510000000001845 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24018051400000218,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0074680000000002245 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13479900999999472,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005292999999999909 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016199801999988495,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015559999999997798 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016553482999995595,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015030000000001709 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06360566299997572,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006984999999999658 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06453573299998538,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006833000000000394 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017907321999985015,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016269999999998785 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01722942500001068,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016670000000002516 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "d258c8ccd710ffc13673eaebb9f6e47c0f0d20e7",
          "message": "Add missing free",
          "timestamp": "2026-02-12T14:43:46+09:00",
          "tree_id": "287bf1fc250f7a157dd60de79223fb3f3e8ca945",
          "url": "https://github.com/komainu8/groonga/commit/d258c8ccd710ffc13673eaebb9f6e47c0f0d20e7"
        },
        "date": 1770875508087,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37904131199999824,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018088999999999855 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27100405300004127,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013255000000000267 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01568291899999963,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00034100000000014674 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015272358999965263,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036699999999997845 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4320190159999981,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00035400000000002096 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24544160000004922,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006848000000000146 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13641232499995226,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0065950000000001285 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01628891000001431,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015540000000002496 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016931093000010833,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015220000000004674 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.062087166999987176,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0074459999999999665 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06638834899996482,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007677000000000378 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.016970796999970617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016150000000001163 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024304864999976417,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017099999999996007 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a2089bc417dbd2b799c739c7e6a33df556b77194",
          "message": "Fix type error",
          "timestamp": "2026-02-12T15:40:44+09:00",
          "tree_id": "cb18bc46db483fb19f2f92177c530ea67c1915ab",
          "url": "https://github.com/komainu8/groonga/commit/a2089bc417dbd2b799c739c7e6a33df556b77194"
        },
        "date": 1770880444106,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36409859899998764,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015145999999999965 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.24914146399999026,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009413000000000005 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016272398999944926,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038800000000005497 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01316935599993485,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003390000000001031 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7122915990000251,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00029199999999995896 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21505228399996668,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007338000000000025 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.11458760499994014,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005828999999999959 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017618016999961128,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012759999999997357 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.015175239000029705,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013090000000000046 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0672059780000609,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007051000000000168 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.061035684000103174,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009103999999999793 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017565398999977333,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013579999999995818 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02130766899995251,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017509999999995585 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0115bc83733e80530de2f6ad962ffe90c39dd46a",
          "message": "Remove a duplicate line",
          "timestamp": "2026-02-12T15:45:38+09:00",
          "tree_id": "1908a40b5130f086f764aeb177aca7e6712b2397",
          "url": "https://github.com/komainu8/groonga/commit/0115bc83733e80530de2f6ad962ffe90c39dd46a"
        },
        "date": 1770880489055,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36127949099994794,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016883000000000065 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2617740399999775,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012573000000000223 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015403214000002663,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003499999999998227 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014921814000047107,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000325000000000103 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.558843631000002,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003759999999999597 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23059886900006177,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006166000000000088 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1367581679999148,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006254000000000398 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016561834000015097,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015949999999997078 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.018485705999978563,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016030000000003264 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06216255399999682,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00696099999999969 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06329585800006043,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008208000000000215 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017074324000020624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001627000000000045 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01753872000000456,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017349999999991539 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "52671ea0b3ef31d300c746c3a16a815f7b795089",
          "message": "Add a missing null check",
          "timestamp": "2026-02-12T15:46:52+09:00",
          "tree_id": "b212e468347aa250c72f8c1932b5bbad45f1e290",
          "url": "https://github.com/komainu8/groonga/commit/52671ea0b3ef31d300c746c3a16a815f7b795089"
        },
        "date": 1770880980762,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3922724829999993,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022012000000000018 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2667271429999971,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014027000000000123 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01589888000000883,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004110000000000502 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01234949300001631,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00030700000000005723 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4467547440000033,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003689999999998972 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2418965479999713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007998000000000033 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1343864929999654,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006336000000000203 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016802500000011378,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00152199999999994 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016870269999969878,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00157199999999999 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06111741600003029,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00743499999999972 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06706281199993214,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007735999999999549 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017791358000067703,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016560000000003239 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026667868999965094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016500000000002346 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "3d8b9dcae13c902affe3ed31a6a6f00c7a94ce91",
          "message": "Add missing error set",
          "timestamp": "2026-02-12T17:05:59+09:00",
          "tree_id": "33464652cc30470cd4accc599c98647bf7828e56",
          "url": "https://github.com/komainu8/groonga/commit/3d8b9dcae13c902affe3ed31a6a6f00c7a94ce91"
        },
        "date": 1770883927917,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3680186909999179,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015843000000000107 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2813071439999817,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017141999999999893 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015409015999978237,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00032999999999999696 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01510182600003418,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004119999999996349 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4375373670000045,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004029999999999867 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24654250100013542,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007300999999999988 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13521350499996743,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006036999999999848 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017585912000072312,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015889999999999238 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016786154000044462,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001509000000000038 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06298640599993632,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006957000000000005 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06271312800004125,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00655399999999981 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01766450899992833,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015730000000000466 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017580180999971162,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017039999999991506 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f84729d94b917c66e7d113f8b8c29352b97ae1f8",
          "message": "Fix English grammar issue\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2026-02-12T17:07:41+09:00",
          "tree_id": "1f07cd5817563455353c8a521eef17001b0f0ae3",
          "url": "https://github.com/komainu8/groonga/commit/f84729d94b917c66e7d113f8b8c29352b97ae1f8"
        },
        "date": 1770884124039,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3728860520000694,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016589999999999994 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28333763900002396,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01754300000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015175902000009955,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003309999999998037 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015075587000012547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003260000000000485 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.396589347000031,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00038099999999979817 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24123751499979562,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005410000000000026 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.134084304000055,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006808999999999704 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016500103000055333,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016120000000001689 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016344140999933643,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014090000000002711 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0598617420000096,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006246000000000085 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.060654778000014176,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00691500000000092 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017225885999948787,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015200000000000768 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026467581999952472,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015069999999994255 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "2ded479ce654ff37a97576b0895b0c12e4737518",
          "message": "Add a check for confirming size mismatch",
          "timestamp": "2026-02-12T21:54:11+09:00",
          "tree_id": "bdf98d3225d710aaace56f99e10eaee464c6cbc4",
          "url": "https://github.com/komainu8/groonga/commit/2ded479ce654ff37a97576b0895b0c12e4737518"
        },
        "date": 1770901248527,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36307253000018136,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01915100000000003 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26663768600002413,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014549000000000312 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015102525999907357,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004180000000001405 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014856765000104133,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00030700000000002947 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.411169039000015,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00031500000000031503 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23004688599996825,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005749999999999922 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1330531360001146,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005769999999999845 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016942676999974537,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016630000000002754 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016510798999945564,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015370000000000106 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060813270999972246,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006497000000000183 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06339636699999573,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005929000000000129 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017154780000055325,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001566000000000095 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025992439999981798,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001695000000000224 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "832c2787d10384dddfe6ed1b7b3e722e14956100",
          "message": "Remove a needless condition",
          "timestamp": "2026-02-12T22:25:56+09:00",
          "tree_id": "083255e6d5ade12dff6cede223bbed5d3711639b",
          "url": "https://github.com/komainu8/groonga/commit/832c2787d10384dddfe6ed1b7b3e722e14956100"
        },
        "date": 1770903201780,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3770334659999435,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020981999999999945 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28280709299991713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01856499999999947 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01560683899998594,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003739999999999577 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015011637000043265,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003870000000000262 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4234478309999758,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00036700000000003397 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2279522229999884,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005589999999999901 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.134148515999982,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0055369999999996256 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016449316999967323,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016460000000001473 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016478078000034202,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015180000000002691 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06042548799996439,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006514999999999882 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.062401208999915525,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006179000000000157 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0170436059999588,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015010000000004464 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024162955000065267,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016059999999997465 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "4cffcf8af1b30fd83817fb7cd42b4ff3e998b805",
          "message": "arch-linux: update to 16.0.0",
          "timestamp": "2026-02-13T15:15:05+09:00",
          "tree_id": "fffb65c98d6ed8fc64eb0ecd5eb1cdca6d0b29f8",
          "url": "https://github.com/komainu8/groonga/commit/4cffcf8af1b30fd83817fb7cd42b4ff3e998b805"
        },
        "date": 1770963733992,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35426067200000944,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019230999999999943 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2926100590001397,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02250499999999958 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016000778000147875,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003760000000003483 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015246422999894094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003529999999993816 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3542576380000355,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004240000000000077 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23233902099980241,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007946999999999912 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13779834000001756,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005986000000000102 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016977451999878213,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015649999999996222 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016916559000037523,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017079999999998763 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.061270710000030704,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0065909999999993335 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06581681000022854,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0072509999999993135 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0176267189998498,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016609999999999125 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02641044699998929,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017019999999994262 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "87fae7ceb91d636ecd40608ae304b5e1f8b12bbf",
          "message": "compress: add support for OpenZL compression and decompression against vector column\n\nThis modification doesn't implement the following features.\n\n- compress with preset by data type\n- learning input data and store learned model\n- compress with learned model\n\nThese features will implement in the following PR.",
          "timestamp": "2026-02-13T16:47:32+09:00",
          "tree_id": "ab382e0d83c7fd6e97476536fb3ed0a46d769f1f",
          "url": "https://github.com/komainu8/groonga/commit/87fae7ceb91d636ecd40608ae304b5e1f8b12bbf"
        },
        "date": 1770969353766,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.353629668999929,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016888999999999987 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2620748670001376,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0130269999999999 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015092390000006617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003820000000003265 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.013288919000046917,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040399999999994607 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6866009699999722,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00037700000000004397 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2097984070000507,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008218999999999976 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.11790573899992296,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006555000000000241 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017537765999975363,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014389999999999958 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014464851000013823,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013130000000004527 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05991270199996279,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007306999999999952 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0587218059999941,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008585999999999816 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.016833915000006527,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015250000000003455 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.027468264999981784,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013380000000003667 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "d3543ea2a8e6677be959d0493ffd85461d91b33d",
          "message": "Add tests for compression with OpenZL for vector column",
          "timestamp": "2026-02-13T16:50:14+09:00",
          "tree_id": "e64640d3fde8fc6f1abf381e75a65d40de4b2b1a",
          "url": "https://github.com/komainu8/groonga/commit/d3543ea2a8e6677be959d0493ffd85461d91b33d"
        },
        "date": 1770970670657,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3893116090000035,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.026842999999999867 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27899478599994154,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02014499999999958 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015697192000004634,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003999999999997339 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015498869999959197,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004260000000005648 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4796565139999984,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000280000000000058 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23025065900003483,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006973000000000049 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13747313199999667,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00579899999999961 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016219188999968992,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001677000000000095 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017054658000034806,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016969999999998653 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06364557699995999,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007084000000000368 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07068732699997327,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008595999999999729 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017472911000055547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016310000000001046 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02663208299998132,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015120000000002076 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "5ede2c5d88ec03cf6123a15c7d3a3944ac37dd12",
          "message": "Fix meaningless tests",
          "timestamp": "2026-02-16T12:41:23+09:00",
          "tree_id": "3b56f45a08ba114dfe2eeb437576f2f44b4de6c7",
          "url": "https://github.com/komainu8/groonga/commit/5ede2c5d88ec03cf6123a15c7d3a3944ac37dd12"
        },
        "date": 1771213525748,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37998024200001623,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02454300000000012 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2971648079999909,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.023712000000000122 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015770906000028617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004310000000000147 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.024589597999948865,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004329999999999057 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4844170229999918,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00035999999999997145 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23048763300002406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007225000000000134 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1370184360000053,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005899000000000182 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017218328999973664,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015030000000002541 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017123340999944503,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015200000000003822 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06304593400003,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007264000000000381 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06605816299997969,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006896999999999848 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017792074999988472,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015800000000005532 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.019544865999989725,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016779999999995965 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a02779d3369f97df38264c94d39321e979fb0498",
          "message": "FIx wrong arguments",
          "timestamp": "2026-02-16T12:42:37+09:00",
          "tree_id": "316ab9c2df31b5afdbde7894120ff0e6c30ee4d1",
          "url": "https://github.com/komainu8/groonga/commit/a02779d3369f97df38264c94d39321e979fb0498"
        },
        "date": 1771213738458,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3740715779999846,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019253999999999966 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.30187043500006894,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02229900000000007 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015897711999969033,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040899999999965964 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01539906699997573,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041299999999977466 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4299422569999933,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00042399999999992444 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24383429600004547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006002000000000091 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13624453199997788,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005110999999999782 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017285169999979644,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001640999999999948 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016888781000091058,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001629000000000158 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06060155900007658,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006482999999999739 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06355969300000197,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007304999999999312 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017729426000073545,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016580000000004091 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024817837999989933,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001406999999999714 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e101118b8dadc8d605c3483140e93b9245a3166d",
          "message": "Add missing copy decompress data",
          "timestamp": "2026-02-16T16:58:29+09:00",
          "tree_id": "900f761f4dc0e227ae509c9e45bc92673757b4db",
          "url": "https://github.com/komainu8/groonga/commit/e101118b8dadc8d605c3483140e93b9245a3166d"
        },
        "date": 1771229097682,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38533817500004375,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02444999999999979 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.3036588710000103,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.025660000000000127 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016141208000021834,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004499999999999227 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015584819000025618,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004979999999999707 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5223046650000072,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004689999999999972 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2414267759999973,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007444999999999771 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1362663469999461,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005391999999999814 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017140147999981536,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015079999999998428 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017395114000038348,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001720000000000138 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06584437999998727,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0076050000000002504 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06962825500005465,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008695999999999371 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01763931800002183,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016160000000002839 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02586924400003454,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016650000000001108 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e47d6d9c095de199cea7ddd501c7d8473696d3a5",
          "message": "Fix style",
          "timestamp": "2026-02-16T17:03:07+09:00",
          "tree_id": "8c48e02842bc03796ad9038d6cc2a0fd7aa9778f",
          "url": "https://github.com/komainu8/groonga/commit/e47d6d9c095de199cea7ddd501c7d8473696d3a5"
        },
        "date": 1771229595882,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3627572970002575,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018977000000000077 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2738636220000217,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017041000000000167 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015832188999979735,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004419999999998314 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015186273999916011,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000474000000000141 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4552519080000366,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002699999999999092 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23073038199993334,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00588400000000007 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1361221930000056,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005237999999999715 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01738187899991317,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001602000000000131 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016704535000030774,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001541999999999738 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06400271699999394,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006803000000000184 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06785662700008288,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00717499999999982 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017990112000006775,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015860000000000596 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017541552000011507,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015270000000002504 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "139811aff3ee4a348df25e5c2178483d8c5d0fe1",
          "message": "Extract the body-only compression case into a separate function",
          "timestamp": "2026-02-18T17:56:09+09:00",
          "tree_id": "b3cbe76e7a1b84ccad55f29cc6ec0c4b1dff0826",
          "url": "https://github.com/komainu8/groonga/commit/139811aff3ee4a348df25e5c2178483d8c5d0fe1"
        },
        "date": 1771405524889,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4173915490000013,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02891400000000005 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.32361059999993813,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.027252000000000054 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018531742999982725,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004910000000001302 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.019550941000034072,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003669999999999507 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6291791880000233,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00042500000000017524 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2531103709999343,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007717000000000029 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14578224799987538,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006409999999999999 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.019972384000027432,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016180000000002304 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.020456592999948953,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016019999999998813 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06634598300001926,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006613000000000341 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07351892300010832,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008563000000000126 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02009392999997317,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016440000000002009 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.022089549000043007,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014270000000003724 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9b2eb652092a8f43405c9aafe20cbb5c6e26e35b",
          "message": "Extract the sections compression case into a separate function",
          "timestamp": "2026-02-19T12:18:48+09:00",
          "tree_id": "a1cf729825596a0e10e1447a959e9fcad7975410",
          "url": "https://github.com/komainu8/groonga/commit/9b2eb652092a8f43405c9aafe20cbb5c6e26e35b"
        },
        "date": 1771471381857,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35252124900003423,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02352699999999995 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28517273700001056,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022741000000000094 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016017295999972703,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046000000000001595 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016067038000045386,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00051400000000007 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.554245585000018,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004700000000000537 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2157305849999318,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006484999999999963 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13465747100002545,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00560700000000014 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016966817999986006,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016780000000002626 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017263747000015428,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016390000000000016 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05914339199995311,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007641000000000175 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06302158499991606,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007713000000000525 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017347579999977825,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017150000000000776 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.034997195000016745,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025440000000002128 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "3f8d0efc5edf4dee6da4b27e195482cb0b8e568a",
          "message": "Fix style",
          "timestamp": "2026-02-19T12:38:56+09:00",
          "tree_id": "fa0bfcdc3458e1ead57d2f709961682aab778f92",
          "url": "https://github.com/komainu8/groonga/commit/3f8d0efc5edf4dee6da4b27e195482cb0b8e568a"
        },
        "date": 1771473155770,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3682746119999365,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01847800000000001 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.287521872999946,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02147400000000027 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016164344000060282,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003820000000000212 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015638172000024042,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00047700000000028275 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.389901411999972,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00032500000000024176 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23965864599995257,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005952000000000179 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13566899499994634,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00566400000000003 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016709410000032676,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00166100000000019 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016824554000095304,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015300000000002811 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05888491699977294,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006869999999999779 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06544905000009749,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006985999999999368 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017961194999998042,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018710000000001503 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018162547999850176,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015109999999996515 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "175985c891d12763ebbd735505b27e1189cdc18f",
          "message": "Fix memory leak",
          "timestamp": "2026-02-19T15:55:02+09:00",
          "tree_id": "32fe300af5a457e14116052a50cbf3f336a45eed",
          "url": "https://github.com/komainu8/groonga/commit/175985c891d12763ebbd735505b27e1189cdc18f"
        },
        "date": 1771485114466,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.34221751999996286,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012439999999999979 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26354954900000394,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013769999999999893 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01630018999992444,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040999999999977166 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012902155999938714,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00028699999999970416 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7929548079999904,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003909999999997804 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21331316099991682,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007776999999999909 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.11386828600006993,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005743000000000012 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016549787000030847,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001365000000000477 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014357768000024862,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013660000000001588 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06036050800003068,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007468000000000474 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05886848900001951,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007917999999999953 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017042458999924293,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013620000000000715 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.021774529999959213,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013700000000001489 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "28e5c9d35fb1492a2bbc9090100afaeab973bc47",
          "message": "Extract the body-only compression case into a separate function\n\nExtracted shared logic for header/body/footer compression.\nSeparated the header/body/footer and body-only compression paths into different functions to reduce complexity.",
          "timestamp": "2026-02-19T16:11:55+09:00",
          "tree_id": "05723c380642991657defd5a3ac42c6b627889b3",
          "url": "https://github.com/komainu8/groonga/commit/28e5c9d35fb1492a2bbc9090100afaeab973bc47"
        },
        "date": 1771486912970,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.34797778500012555,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014924000000000034 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2567890949995899,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013682999999999723 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016174376999856577,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004019999999998747 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012850686999968275,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00030099999999991245 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.746873327000003,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00035899999999991494 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21089681700004803,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008666999999999925 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1176416150001387,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007661000000000057 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016266554999901928,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013620000000001964 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.02750587799994264,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013900000000000856 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0653365789999043,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007735999999999993 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06462934000023779,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008152000000000326 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018809118000035596,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013960000000003414 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.015124923000030321,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014299999999995705 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ccd8aeef53bc3c3242bf586c2c6535de1915dc72",
          "message": "Insert a line break to easy to read",
          "timestamp": "2026-02-19T17:34:15+09:00",
          "tree_id": "4918bac180c75f22721f4721b361607abbcb3748",
          "url": "https://github.com/komainu8/groonga/commit/ccd8aeef53bc3c3242bf586c2c6535de1915dc72"
        },
        "date": 1771490286414,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38631496499999685,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0216640000000001 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2997299199999759,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.024080999999999547 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01602350499996419,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038299999999999446 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01561052500002802,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004940000000000222 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.426452095000002,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003479999999997929 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24029012500000135,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007711999999999983 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1355502860000115,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006172000000000344 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017064611000023433,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001619999999999705 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01697927099996832,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015519999999999146 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06080698100001314,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006644999999999859 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06592599799998311,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007676000000000904 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018326839000053496,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018930000000003666 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018084899999990967,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015300000000003089 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "8655bd70c9b75ef716304a9146678119bffc0870",
          "message": "Don't use a array of pointer",
          "timestamp": "2026-02-20T15:28:43+09:00",
          "tree_id": "2b322d63bbea331103e3f1987f600b110a3ac826",
          "url": "https://github.com/komainu8/groonga/commit/8655bd70c9b75ef716304a9146678119bffc0870"
        },
        "date": 1771569179064,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3875139850000551,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02023799999999981 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2611520990000429,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012874999999999942 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015146002000022918,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033400000000008423 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015509616000031201,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003919999999997259 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4283141410000155,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00028200000000006 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2399310789999447,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007473999999999925 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13441843999999037,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0059069999999995515 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016987312000026122,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014830000000001231 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016854804999979933,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001466999999999885 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0584771409999405,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0068010000000002235 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06482340700006262,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0074640000000004425 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01779195299994285,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015779999999994132 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026373889000012696,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001515000000000405 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e75d7ef621bae2c9977d862f768a118a8e987351",
          "message": "Fix a wrong comment",
          "timestamp": "2026-02-20T16:15:27+09:00",
          "tree_id": "af453ac2e5b00a60621ac115fa57737cf4d27942",
          "url": "https://github.com/komainu8/groonga/commit/e75d7ef621bae2c9977d862f768a118a8e987351"
        },
        "date": 1771571958991,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38191608900004326,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019532000000000105 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2755529289999856,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016550999999999427 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014758129000000508,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003500000000000725 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015264654000020528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003919999999997259 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4256104359999995,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00039299999999989343 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23794298100006017,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006194000000000061 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13213498899995102,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0050420000000000464 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01674927099998058,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001487999999999795 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017142363000033356,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017400000000000748 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0588069560000406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00697600000000019 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06654548699998486,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008264000000000743 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017656958000031864,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014439999999995567 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02620215100000678,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00143000000000007 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "b1ddb56a20722ac5e8e51ef65fac1e3f5891a8d5",
          "message": "compress openzl: add support for Float32 array compression",
          "timestamp": "2026-02-25T15:04:25+09:00",
          "tree_id": "5bb5d4cedba56b8db813ce550f9d648d9bc1a1d8",
          "url": "https://github.com/komainu8/groonga/commit/b1ddb56a20722ac5e8e51ef65fac1e3f5891a8d5"
        },
        "date": 1772000300737,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3670452470003056,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016881999999999925 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27990602099998796,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016176000000000024 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015412079000043377,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036500000000022625 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014911735000168846,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038500000000030177 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5139590459999681,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00029200000000009774 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22682274699991467,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007718999999999837 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13563078000004225,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005243999999999721 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.015684157000123378,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014140000000000263 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016516648000106215,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015969999999999596 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06246982500010745,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00654099999999988 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06410485700007484,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0078940000000004 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.016672677999963526,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014939999999994957 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02571060199989006,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015000000000000013 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "03c324052a693571e797e6ae54133bd75e07cc4d",
          "message": "compress openzl: add support for Float32 array compression",
          "timestamp": "2026-02-25T15:09:20+09:00",
          "tree_id": "5c98f9212ae593cab68457326e0866110ff48918",
          "url": "https://github.com/komainu8/groonga/commit/03c324052a693571e797e6ae54133bd75e07cc4d"
        },
        "date": 1772001053079,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3554902719999973,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01577599999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2845737460000919,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017914999999999986 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014791650999995909,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003250000000002695 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014854802999934691,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003370000000000595 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3548459830000184,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00037099999999998245 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22742864199994983,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006691999999999948 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13787125999988348,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006632000000000082 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.015906731000086438,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016339999999999688 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016518606000204272,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00151100000000004 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.059451862000173605,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0077499999999995905 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06510973899992223,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006655999999999912 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.016838057999962075,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001699999999999896 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025706580999894868,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015160000000003226 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "4102799b10c324d7c197bf4d0a3fe4ba902920f8",
          "message": "compress openzl: add support for Float32 array compression",
          "timestamp": "2026-02-25T15:57:07+09:00",
          "tree_id": "bd13eda0b990c507fd45096e31de4019c169dea2",
          "url": "https://github.com/komainu8/groonga/commit/4102799b10c324d7c197bf4d0a3fe4ba902920f8"
        },
        "date": 1772003102534,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.355672898000023,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016272000000000036 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2850915419998614,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017635000000000012 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015315685000018675,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004429999999999712 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014959960000055617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003219999999997114 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4141410689999816,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004200000000000037 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22872540400004482,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006596999999999964 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.139495494000073,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006000000000000005 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01696220200000198,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016429999999999778 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016488620000075116,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015709999999998225 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0652485640000009,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008459999999999968 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06530431899994937,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007329999999999753 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017002046999834874,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013869999999997773 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017485588999988977,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015330000000002286 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9a8ed050b949b666f3615a5e6fc2af235072b66d",
          "message": "Add missing error handling",
          "timestamp": "2026-02-25T16:15:10+09:00",
          "tree_id": "30ab56eae1f4360f1e237d7b4533ca455b1845a8",
          "url": "https://github.com/komainu8/groonga/commit/9a8ed050b949b666f3615a5e6fc2af235072b66d"
        },
        "date": 1772005646528,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3633979270001646,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016071999999999836 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.269701553999937,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014538999999999525 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01577125099998966,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042900000000029026 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015436554999951113,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00034800000000015374 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6978851709999958,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003509999999997404 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2406860679999454,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00868400000000008 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13563992100000632,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006455000000000127 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016962823000085336,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017790000000001416 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.026953394000031494,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020289999999995034 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06171978499986608,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007611000000000145 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0632579519999581,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007935999999999693 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01855667400002403,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018220000000001013 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018205770999998094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017129999999996315 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "22564ba1867311b806efd9960c84e729a2bd06f0",
          "message": "Don't use meaningless variable",
          "timestamp": "2026-02-25T16:40:04+09:00",
          "tree_id": "451500fa0838f362f41cde086b5bd4c88f70b9b0",
          "url": "https://github.com/komainu8/groonga/commit/22564ba1867311b806efd9960c84e729a2bd06f0"
        },
        "date": 1772005897221,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3729873889999453,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019755999999999635 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2944857780000234,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017141000000000378 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014417948000016167,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046200000000026775 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01665434399996002,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039499999999970115 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5757983199999899,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004150000000000542 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23610146500004703,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008274000000000059 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1538372589999426,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00696499999999961 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016823148000128185,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016919999999998048 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01769605300000876,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016290000000003246 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.059287378999897555,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008274999999999755 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06267439599986346,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007648000000000016 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017577775000006568,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001761000000000068 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018647307000037472,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001550000000000329 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "b3f149f155039c16c5525a24549c0136c442f32e",
          "message": "Use variable",
          "timestamp": "2026-02-26T09:31:57+09:00",
          "tree_id": "0ea152663c91ca726a1c2733ac522de38dc5d4a7",
          "url": "https://github.com/komainu8/groonga/commit/b3f149f155039c16c5525a24549c0136c442f32e"
        },
        "date": 1772066431242,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38978649099993845,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.024259000000000044 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.266488569000046,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015480000000000216 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016262953000023117,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042899999999979066 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.0156939910000915,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037200000000003897 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5518327620000036,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004310000000000702 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24933052900013308,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008763999999999939 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13662414800006673,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006024000000000307 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01684843999998975,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001628999999999936 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01732254599994576,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015859999999998098 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05967922200011344,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007393999999999651 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06700097899988577,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006912999999999558 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018086569999923086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018270000000001618 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02725648200004116,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018239999999996037 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f3e652d6f1ed1199806cad4248d363f046046308",
          "message": "Fix wrong test data",
          "timestamp": "2026-02-26T16:15:01+09:00",
          "tree_id": "756ede346a1964c0266e81ff2520111e8fafc768",
          "url": "https://github.com/komainu8/groonga/commit/f3e652d6f1ed1199806cad4248d363f046046308"
        },
        "date": 1772090498206,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39124287300003857,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02526400000000016 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28304083399996216,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020871999999999558 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01613149099998168,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043799999999974415 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01565328899994256,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043799999999993844 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7121683939999741,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00041900000000033577 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24050589400013678,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00895699999999991 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1384956500000385,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007731000000000321 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01720388399996864,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016569999999999363 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017771895000066706,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017420000000001323 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06574944100003677,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009237000000000023 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07255303700014792,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008989999999999693 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017688775000124224,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001738999999999824 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.028434860999993816,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002085000000000087 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "3542292249bb4e0462d586fc1c4562c649d03658",
          "message": "Don't use magic number and add more comments",
          "timestamp": "2026-02-26T16:36:38+09:00",
          "tree_id": "bd9e1318140234dae8ff6e89f3c660e748ab3332",
          "url": "https://github.com/komainu8/groonga/commit/3542292249bb4e0462d586fc1c4562c649d03658"
        },
        "date": 1772091647973,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3678988470001059,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022480000000000083 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29550895300002367,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020756000000000024 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015320458000019244,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000475000000000364 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015600839999990512,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044199999999999795 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5237531729999887,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000425000000000314 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2365051370000515,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007755000000000067 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.15393922200001953,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0067990000000001105 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016639726000050814,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016939999999997235 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017608939000012924,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016579999999997153 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0602271629999791,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009564000000000267 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06315172199998642,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007840000000000041 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017623331999857328,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017559999999994247 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017912236999961806,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017639999999999878 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "726282a1ff75833cc99099139fb44d1fff9411be",
          "message": "Use more suitable function name for readability",
          "timestamp": "2026-02-26T16:38:13+09:00",
          "tree_id": "d7b31fa96b64ab8895353923dfff8dee8aab7766",
          "url": "https://github.com/komainu8/groonga/commit/726282a1ff75833cc99099139fb44d1fff9411be"
        },
        "date": 1772092172588,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4022423559999595,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.025524000000000074 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2822248709999826,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01962700000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016243392000035328,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044800000000000395 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.025460433999967336,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004449999999996679 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5413247339999998,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004090000000000482 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2393053019999627,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006584000000000312 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13857566599995153,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005595000000000155 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01715035799998077,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001665999999999862 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017389751999985492,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00173300000000004 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06276304199997185,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007073000000000121 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06886371000004488,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0076210000000007105 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018491221999994423,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018549999999996347 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01779722200001288,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015009999999996138 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "614d952dcb22c033131814d71383e3c20f9d13db",
          "message": "Remove a condition\n\nIt's not necessary currently.\nBecause this function is called only body compression case currently.",
          "timestamp": "2026-02-26T16:46:23+09:00",
          "tree_id": "86487f02cce32e9c379aed66652a8f035f123068",
          "url": "https://github.com/komainu8/groonga/commit/614d952dcb22c033131814d71383e3c20f9d13db"
        },
        "date": 1772092908641,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4137236970001368,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.032039000000000345 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29886659799996096,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.025988000000000455 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01568306800004393,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004579999999999862 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016149555999959375,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004719999999997504 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5940233720000379,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0005440000000001 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24793852899995272,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009565000000000157 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1379244650001965,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007044999999999885 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01716929999997774,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017400000000002136 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017371907000097053,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015030000000004484 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0638127379999105,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007578999999999669 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07061610099981408,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008343000000000184 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.012841615999946043,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020340000000000913 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02703108599985171,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016739999999996202 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "67ceb3a58d6e61aca4bd53d462179f0d4212368a",
          "message": "Fix a typo",
          "timestamp": "2026-02-26T16:50:51+09:00",
          "tree_id": "6c87cf873bba5f47dbcc0deed13e40464ace78f8",
          "url": "https://github.com/komainu8/groonga/commit/67ceb3a58d6e61aca4bd53d462179f0d4212368a"
        },
        "date": 1772093527001,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38186138299994354,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02682800000000038 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2835590420000358,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01986099999999974 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015138171000103284,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004129999999999967 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015662681000037537,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003820000000003265 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5318358729999773,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00044699999999986417 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23546975000016346,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008514999999999912 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.15379775700012033,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0069579999999998254 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016990358999919408,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015619999999998968 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017281608000018878,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015300000000000313 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05742875999999342,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008183999999999969 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06765478199997688,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008298000000000083 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01742344100000537,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018179999999999585 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.0180852920000234,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018560000000001353 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "430ea4a2d3ea64f86fd286bceef0512b9606af3a",
          "message": "Move a test to a more suitable location",
          "timestamp": "2026-02-26T16:53:26+09:00",
          "tree_id": "56af701c48cb619ff71ca16d410bf60a37a1b684",
          "url": "https://github.com/komainu8/groonga/commit/430ea4a2d3ea64f86fd286bceef0512b9606af3a"
        },
        "date": 1772094015425,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3851615580000214,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.023607999999999962 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26184336400001484,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015282999999999686 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015218768000011096,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043200000000004346 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015599621999967894,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039099999999980817 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4988593760000128,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016599999999999948 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24298874099997647,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008154999999999996 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13685625499999787,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00678599999999982 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016790966000002072,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014390000000000236 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017838662999963617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001598000000000016 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06468587699995965,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008605999999999808 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0697452800000633,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008002000000000037 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018138260999990052,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016679999999997253 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.027511726999989605,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001710999999999685 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "578a83d38e255456038eacc0d850c3971747ee5e",
          "message": "Use body_n_elements",
          "timestamp": "2026-02-26T17:18:46+09:00",
          "tree_id": "8bfecf4de344f2f9c58197419a061e5b6771b5fc",
          "url": "https://github.com/komainu8/groonga/commit/578a83d38e255456038eacc0d850c3971747ee5e"
        },
        "date": 1772095230405,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37544168599987415,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02067899999999992 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.30239750300012247,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02525099999999922 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01743667000005189,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004589999999999872 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016209755000033965,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004969999999999697 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 2.000004332000003,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003610000000000002 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24854810600004384,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00971499999999964 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14062301500001695,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008561999999999903 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01776153999998087,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019089999999999108 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.018358082000077047,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002212000000000075 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06467648599993936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009110000000000368 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07343943200004333,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008508999999999156 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.019578424999963318,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0022060000000003466 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02142934700003707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023500000000010735 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "b000d9bd613b0442f13218c877ffff1c3213f610",
          "message": "Store element size",
          "timestamp": "2026-02-26T17:26:10+09:00",
          "tree_id": "7e71fc35a6e7ae5072b4fe2d8797d601b8e2fed0",
          "url": "https://github.com/komainu8/groonga/commit/b000d9bd613b0442f13218c877ffff1c3213f610"
        },
        "date": 1772096790674,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3915211669998939,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022975999999999996 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2866774510000596,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019732000000000083 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01661073100001431,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044599999999994644 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015586586999916108,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003540000000000765 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5130342999999584,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00039400000000000546 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2513419159999444,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008738000000000051 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14006082899999228,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006863000000000008 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.018039582000085375,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019080000000000485 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017320258000040667,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016780000000004014 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06351030299998683,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008501999999999496 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0709550399998875,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008566000000000351 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018594675999963783,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001768000000000186 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.019119058000001132,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002132999999999996 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fdba7daf7039dd319fcb17f6efea45f9da001e49",
          "message": "Fix wrong format specification\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2026-02-26T17:28:46+09:00",
          "tree_id": "9ceb5f8da23f34196ca465cf7a1e8b1cee2807ba",
          "url": "https://github.com/komainu8/groonga/commit/fdba7daf7039dd319fcb17f6efea45f9da001e49"
        },
        "date": 1772098144601,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38457637299998737,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019862000000000102 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2759754820000069,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01676999999999937 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01587965700002769,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004569999999996799 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015443627999957243,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004159999999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.8450477590000105,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004390000000000782 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25276241800003163,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008917999999999676 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14587818299995092,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009173999999999932 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.019404125999983535,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002710000000000129 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017898957000028304,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020229999999998582 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06573083399996449,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008714999999999945 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0728722239999513,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008567999999999548 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.019849220999986983,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0022780000000004463 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.028485573999944336,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025210000000004673 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "08254159c1232ddc4bb998cc1e5d4fa09bda799f",
          "message": "Use more appropriate error message",
          "timestamp": "2026-02-26T18:45:03+09:00",
          "tree_id": "0464ab13d17f05ee8c815eb240fc37f214fc444b",
          "url": "https://github.com/komainu8/groonga/commit/08254159c1232ddc4bb998cc1e5d4fa09bda799f"
        },
        "date": 1772099594224,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36737393299995347,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020415999999999948 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2657224829999336,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015644000000000075 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01625044799988018,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00048299999999998344 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.0226500290000331,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037200000000015 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4453397220000284,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004249999999998977 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23854349100002992,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006236999999999715 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1366032239999413,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005538999999999655 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016738780000082443,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014810000000001489 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016774705999978323,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015540000000002774 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06257629399988218,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007413000000000114 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06382525699996222,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0073459999999992975 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017617723999990176,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001701000000000119 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02491454400001203,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001681999999999656 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6793c4581329eaf8ae9f850cf3a82c1ce6b7cd88",
          "message": "Remove a needless new line",
          "timestamp": "2026-02-26T21:52:43+09:00",
          "tree_id": "4d8e052bbb4f61b490f0f7c7e389341f30893e33",
          "url": "https://github.com/komainu8/groonga/commit/6793c4581329eaf8ae9f850cf3a82c1ce6b7cd88"
        },
        "date": 1772110784522,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3812995350000392,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.021679999999999977 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27761018399991144,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018762000000000473 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01570912199997565,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041399999999996995 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01551075099996524,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00034100000000009123 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5318371250000382,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003489999999999882 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24109211999984836,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009304999999999897 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1356196550000277,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0057889999999997666 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.0168936790000771,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001503000000000032 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022473627000010765,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002094999999999958 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.061558750000017426,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006408000000000441 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06694892199993774,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00768199999999955 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017343249999953514,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016029999999996603 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.020159120000016628,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001680999999999544 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8a2fb20367b105cad404212f609c9752168e917",
          "message": "Use more suitable message",
          "timestamp": "2026-02-26T21:56:04+09:00",
          "tree_id": "80c93830595d2cd7f061377630b59da6432aa33e",
          "url": "https://github.com/komainu8/groonga/commit/c8a2fb20367b105cad404212f609c9752168e917"
        },
        "date": 1772111128565,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3794943699999749,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022465999999999847 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26973364499991703,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016403000000000417 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015877910999961387,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004619999999999902 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016060697999932927,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005329999999999224 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6895387429999573,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0005259999999998599 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24074266100001296,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00949300000000014 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1392058530000213,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007640999999999565 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017790390000016032,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018419999999999548 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01729605700012371,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018100000000003946 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06945248999994647,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008520999999999862 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06984142200002452,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008154999999999857 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017884852999998202,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017959999999999088 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018330844999979945,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017529999999995605 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e3fff84065dbca4edcda70bf194d6cfd9bef977b",
          "message": "Fix style",
          "timestamp": "2026-02-26T22:00:27+09:00",
          "tree_id": "f5db766e4f8d4c19d4ccb30a049ae368418b8d89",
          "url": "https://github.com/komainu8/groonga/commit/e3fff84065dbca4edcda70bf194d6cfd9bef977b"
        },
        "date": 1772113117877,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39799230400001306,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.027408000000000043 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2982711200000381,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02492499999999989 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015531189000029144,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039500000000020075 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015599235000024692,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000420000000000309 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4203634950000037,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00039799999999989844 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23747881500003132,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006644000000000094 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13484151000002953,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005790999999999935 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017044072999965465,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015850000000000863 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017141871999996283,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016579999999999373 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06028334299995208,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006500999999999951 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06906374700002971,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008051000000000141 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017461045999993985,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015519999999997758 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.0266702809999515,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001564999999999983 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "8aef31569571f594bc66683377fd73d8d88fd672",
          "message": "Remove a needless modification",
          "timestamp": "2026-02-26T22:01:08+09:00",
          "tree_id": "fc8d8d19c9b88b945b00039eaa97bee8d473bad7",
          "url": "https://github.com/komainu8/groonga/commit/8aef31569571f594bc66683377fd73d8d88fd672"
        },
        "date": 1772114505621,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38984841700010975,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.025990000000000096 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.3036424220001095,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.025470000000000215 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016139582999869617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004169999999999452 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015489157000047271,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042899999999998495 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6750944960000425,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00045300000000014773 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23861608699991166,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008391999999999816 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1373618280000528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00788300000000014 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01746504299995877,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016350000000002196 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01735702999997102,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017330000000000123 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06459849499992742,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007241999999999735 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0642513880001161,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007462000000000024 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.008887153999978636,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014519999999999533 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024521217000028628,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015530000000006094 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "27262dce4105960594d0910dd828a5f335109f4d",
          "message": "Add new lines for readability",
          "timestamp": "2026-02-26T22:02:57+09:00",
          "tree_id": "2777ed01858f6b352c2e1db7c2796b1fcceb4f74",
          "url": "https://github.com/komainu8/groonga/commit/27262dce4105960594d0910dd828a5f335109f4d"
        },
        "date": 1772115334666,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3892584409999813,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.025868000000000196 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2948661539999762,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02238900000000013 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015457270000013068,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004029999999996259 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015599757000018144,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004329999999999057 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.450850628000012,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0005410000000001247 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23990830799994,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005984000000000073 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1323927430000822,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005290999999999962 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016912173999969582,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015290000000001969 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01702958300006685,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001510999999999929 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06418982799993955,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006884000000000265 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06724084800003993,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007856999999999864 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017056985000010627,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015169999999997685 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026721878000046217,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015809999999993885 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "5e7de9ee21d43ea48e1a23b97775e1852fa8d363",
          "message": "Add a mew line for readability",
          "timestamp": "2026-02-26T22:05:09+09:00",
          "tree_id": "15dbb068c60676846a9b7a9a31057ed99fe269ab",
          "url": "https://github.com/komainu8/groonga/commit/5e7de9ee21d43ea48e1a23b97775e1852fa8d363"
        },
        "date": 1772115526533,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38557580000002645,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.024435999999999958 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29824751399996785,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.021280999999999772 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01555973800003585,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00045100000000025675 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015453497000009975,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00045800000000006946 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.509944723999979,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003830000000000222 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23592095600008633,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009243000000000043 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.15091676900010498,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005377999999999855 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016413616999898295,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015429999999997113 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017189496999890252,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015219999999996903 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.058546151000086866,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007968999999999948 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.060819726999966406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007623000000000518 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017670162999820604,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016159999999997843 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026294796999991377,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016980000000000606 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f86119cd659cff2683b1b446782d696229d50219",
          "message": "test: simplify",
          "timestamp": "2026-03-02T17:37:15+09:00",
          "tree_id": "1eb52d28f8c72bf452e1bb89a323c22844b6b630",
          "url": "https://github.com/komainu8/groonga/commit/f86119cd659cff2683b1b446782d696229d50219"
        },
        "date": 1772441370988,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4041633210000555,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.027615000000000195 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2776756100000739,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016585999999999573 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015883244999997714,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003590000000003868 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02500632799996083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00047500000000022524 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.489971258999958,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003259999999997987 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24280705699999316,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007520999999999833 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13656906300002447,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005960000000000076 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016577786000027572,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015639999999996768 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017244065000056708,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015890000000000348 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06448765799990497,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007232999999999878 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06870968900000207,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008038999999999796 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017556593000051635,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001589999999999786 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018046325000000252,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001625999999999933 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c5bcddc84d64eeec07aa3d39c5ebb3261ebdae28",
          "message": "Don't use ZL_TypedRef_createNumeric when we use vector with weight\n\nBecause ZL_TypedRef_createNumeric expects the unweighted Float32 uvector layout",
          "timestamp": "2026-03-02T17:37:30+09:00",
          "tree_id": "4bb3a5839f449e082127dfd6ab918ecdf1917fb4",
          "url": "https://github.com/komainu8/groonga/commit/c5bcddc84d64eeec07aa3d39c5ebb3261ebdae28"
        },
        "date": 1772441438516,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39842730800000936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.023873000000000033 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27520949699999164,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015610000000000096 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01585543300001291,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004279999999998729 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02294120599992766,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00045899999999982066 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.857093212000052,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000356000000000134 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24541844500004117,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008155000000000218 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14175121900001386,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006561000000000122 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016990082999939204,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016459999999998143 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017211815999985447,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015609999999997293 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06233502299994598,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007385999999999601 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07123216199977378,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007949000000000178 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018035640999983116,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017000000000001458 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018028737999998157,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016930000000000278 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a4e6cb7ca2a764b0b8a07be5b3d6360ba4b47b67",
          "message": "Don't incorrect reference in error message\n\nBecause data->body may pointed unrelated bytes.",
          "timestamp": "2026-03-02T17:49:49+09:00",
          "tree_id": "ead182356c65b460425daaf8cea80e0257e5ff17",
          "url": "https://github.com/komainu8/groonga/commit/a4e6cb7ca2a764b0b8a07be5b3d6360ba4b47b67"
        },
        "date": 1772442872193,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3787057370000184,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020755999999999955 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2953958670000816,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022878999999999677 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01580742399994506,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037500000000023626 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015831698000113192,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036399999999991994 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6201742279999962,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004090000000000482 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24950193999995918,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007700999999999972 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14134261000009474,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00628600000000025 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01763373899996168,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017709999999999393 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017099785000027623,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016339999999999688 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06326691300017728,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007957999999999757 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06788803000011967,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006779000000000479 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018455065000011928,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001546999999999743 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017740995999986353,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001515999999999823 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "39e48cb5e27321785ef9b76a32600011f814cf04",
          "message": "Use more suitable error message",
          "timestamp": "2026-03-02T18:23:23+09:00",
          "tree_id": "17fd6f00a392ae751f48c8a11155cabdb071fc26",
          "url": "https://github.com/komainu8/groonga/commit/39e48cb5e27321785ef9b76a32600011f814cf04"
        },
        "date": 1772444332983,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4087513289999265,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02652900000000022 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27894842099993866,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01853700000000072 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01674481099996683,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042499999999967564 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016086096000037742,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004509999999998682 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6363023460000363,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00039999999999995595 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24717162499996448,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008843000000000018 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14045682100004342,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006565000000000015 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01748058800006902,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015719999999997958 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017254616999991867,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016490000000000116 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06287010699998064,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008309000000000191 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07013296500014121,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008737000000000744 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017953834000024926,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001748999999999834 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01963137499996037,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016439999999999788 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "abe@clear-code.com",
            "name": "Abe Tomoaki",
            "username": "abetomo"
          },
          "distinct": true,
          "id": "071e1aad32d1f46e62fa7e3dae75585abd2097ed",
          "message": "compress openzl: add support for Float32 array compression",
          "timestamp": "2026-03-05T11:52:14+09:00",
          "tree_id": "48d95c93a1723a14d20c774c74fea012138f5c15",
          "url": "https://github.com/komainu8/groonga/commit/071e1aad32d1f46e62fa7e3dae75585abd2097ed"
        },
        "date": 1772679932265,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3750682639997649,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02084399999999989 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27014226800042707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015706000000000248 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015607785000156582,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003759999999998487 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015408315000286166,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033900000000025576 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5370542089999617,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0004189999999998639 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24226335599973936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005761999999999934 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14077938900004483,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00552200000000011 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01778392400001394,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015789999999999693 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.0174707749999925,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001563000000000092 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06172108999999182,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007262000000000171 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06777607600065494,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007579999999999837 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017901710000160165,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019670000000000243 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01770233199977156,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016069999999999973 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abe@clear-code.com",
            "name": "Abe Tomoaki",
            "username": "abetomo"
          },
          "committer": {
            "email": "abe@clear-code.com",
            "name": "Abe Tomoaki",
            "username": "abetomo"
          },
          "distinct": true,
          "id": "e79357b9d8fba7daee7b9a467a58e74cbfc6eb6f",
          "message": "compress openzl: add support for Float32 array compression\n\nCo-authored-by: Horimoto Yasuhiro <horimoto@clear-code.com>",
          "timestamp": "2026-03-06T11:03:09+09:00",
          "tree_id": "5b6118f7e31c94eaf211a5a4ea1a1d55fdeca893",
          "url": "https://github.com/komainu8/groonga/commit/e79357b9d8fba7daee7b9a467a58e74cbfc6eb6f"
        },
        "date": 1772762971272,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3950922680000417,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02525000000000019 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2651172859999633,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015647000000000272 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015378784999938944,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037300000000012323 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.024152285000070606,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046099999999982266 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4433190080000031,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00040799999999996395 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23701059999996232,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005559999999999898 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1345218110000701,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005510999999999974 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017249275000040143,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016410000000000036 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.024570030999996106,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001741000000000159 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06542801000000509,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008357000000000281 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0682254839999814,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0090370000000001 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01775836599995273,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015640000000001208 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017782679999982065,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001688999999999996 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "abe@enzou.tokyo",
            "name": "Abe Tomoaki",
            "username": "abetomo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dacb8069cf8ab9054490671cc596037be5ade1ec",
          "message": "Update lib/compressor.c\n\nCo-authored-by: Sutou Kouhei <kou@cozmixng.org>",
          "timestamp": "2026-03-06T11:55:07+09:00",
          "tree_id": "de3194eaf01a770e431dcf3e76fdf32854d8a4f8",
          "url": "https://github.com/komainu8/groonga/commit/dacb8069cf8ab9054490671cc596037be5ade1ec"
        },
        "date": 1772766168512,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37528190099988024,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02022500000000016 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26848462900022696,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015298000000000062 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016038538999964658,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044699999999989193 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02473637399987183,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004279999999996509 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5347681759999432,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003310000000000535 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24355026699970495,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006638000000000116 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13561215700008233,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005340999999999707 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016640404999975544,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015440000000002396 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01936095899998236,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016020000000002699 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06373509800027932,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0073410000000002085 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06613636399993084,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0074649999999994165 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018370294000078502,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017129999999996592 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018081663999964803,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001687999999999884 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f168892123939bc204d6e636dda345a02ada60f4",
          "message": "ci: remove post announce for X\n\nWe can't use X API well...",
          "timestamp": "2026-04-14T15:44:09+09:00",
          "tree_id": "b2024c801bea7e77e5cce9cbae031b3fd1cebdcc",
          "url": "https://github.com/komainu8/groonga/commit/f168892123939bc204d6e636dda345a02ada60f4"
        },
        "date": 1776150465831,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.40630059899990556,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019681999999999963 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27491359300000795,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011532000000000514 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.0150450930000261,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003560000000000507 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015251561999946261,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035500000000010523 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4913860829999521,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017299999999997873 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25112065299998676,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005990999999999996 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14975919100004376,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005697999999999981 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01627168400005985,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015470000000002426 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.025410468000018227,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016040000000002719 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06687686899994105,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006472999999999909 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.07227409199992962,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00698899999999994 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017791394000084892,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001579000000000108 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01794947299993055,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019030000000004321 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "5b6161093c33b844823bb7f6d1c5b3362ac280c2",
          "message": "draft: fix race condition",
          "timestamp": "2026-04-21T18:14:15+09:00",
          "tree_id": "66d3ed555e293e7419cdf482df9f4dad0b0f1fef",
          "url": "https://github.com/komainu8/groonga/commit/5b6161093c33b844823bb7f6d1c5b3362ac280c2"
        },
        "date": 1776763345585,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37946911700004193,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015418000000000043 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2955265730000747,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019485000000000086 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015537789000006796,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004470000000000862 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015788058000055116,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004879999999998219 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7912613629999896,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00028000000000025227 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23709708999996337,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00680499999999977 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13687080199991897,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005823999999999857 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016145229999949606,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015530000000001376 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01720529999994369,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014910000000001034 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06862952500011943,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007027000000000047 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0708837610000046,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007764000000000049 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017298030999938874,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015700000000000713 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017741099999909693,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001649999999999846 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "2229b1158ba4e292a115b43032650e3f5688cc13",
          "message": "cmake: add support for LTO",
          "timestamp": "2026-04-24T09:27:29+09:00",
          "tree_id": "2d7642165a351cae9e9b9d9925a8ecf825267aa4",
          "url": "https://github.com/komainu8/groonga/commit/2229b1158ba4e292a115b43032650e3f5688cc13"
        },
        "date": 1776990978951,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3761716229998342,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013728999999999825 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2776489010000205,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01066199999999981 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015081724000026497,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036900000000011923 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015555890000030104,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005369999999995656 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5781656639999824,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00031999999999998696 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22893918700009408,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0066139999999998145 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14857269899988523,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00571499999999997 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01638051400010454,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016209999999999836 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01680508800006919,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001595000000000124 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06269486599984475,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006874000000000255 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06629301300006318,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00764099999999987 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02144363100001101,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005450999999999484 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.022841933999927733,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002232999999999735 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "50f1eb374a90fd484de6da2ac16f13678651a1fb",
          "message": "cmake: add -mbig-obj flag to fix 'too many sections' error on Windows",
          "timestamp": "2026-05-01T17:04:53+09:00",
          "tree_id": "4a62dcf07697c2e06dea29f7270a87e2b7f8c91f",
          "url": "https://github.com/komainu8/groonga/commit/50f1eb374a90fd484de6da2ac16f13678651a1fb"
        },
        "date": 1777623332477,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36801290399995423,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010498999999999967 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26490014099988457,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0077810000000003016 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015814096999974936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003789999999999072 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012943774999996549,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003519999999998663 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.8262242010000023,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002449999999999952 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2239697069999238,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00761299999999987 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12911856499999885,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007064000000000195 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01662022200002866,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013400000000001328 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014990396000087003,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012989999999996477 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0647490759999414,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006543000000000285 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06564560300000721,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008724999999999955 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018578138000066247,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015339999999999243 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01780678699992677,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014710000000008883 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "dd0d4f2d46dd8e93e2269195ccf5f355a051d5b0",
          "message": "Test whether occurs error or not",
          "timestamp": "2026-05-07T17:56:38+09:00",
          "tree_id": "8333a6909ddb2ad5eb570376e17b638436a26681",
          "url": "https://github.com/komainu8/groonga/commit/dd0d4f2d46dd8e93e2269195ccf5f355a051d5b0"
        },
        "date": 1778144742873,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3700131559999704,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010429999999999925 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2624083759999394,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008469999999999867 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015576004000081412,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003500000000000725 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01447067299994842,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003889999999999727 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.803001232999975,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000233000000000122 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22491741000004595,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007553000000000129 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1275246679999782,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007047999999999693 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017175053000073603,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015670000000001516 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.015490488000011737,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001432000000000197 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0673582630000169,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006971000000000144 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06318310799997562,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007585000000001035 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01843115300005138,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016099999999998893 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.028930158000036954,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017800000000001148 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e66a0c2814a047e94314957f1b913b5587677b72",
          "message": "Test",
          "timestamp": "2026-05-08T12:37:23+09:00",
          "tree_id": "becb4fbca0ba0826e526b6d82a1bee04091cd035",
          "url": "https://github.com/komainu8/groonga/commit/e66a0c2814a047e94314957f1b913b5587677b72"
        },
        "date": 1778211664165,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38727574200001413,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016368999999999995 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29887481199995136,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016371000000000052 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016402275000046984,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039199999999950386 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015250498999989759,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003330000000003608 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3971701210000163,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00013499999999999623 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2532741990000318,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005809000000000036 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.15012888499995825,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005401999999999796 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01639810300002864,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001449999999999979 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01657235199999718,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015500000000000236 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06339295500001185,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005970000000000225 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06718352599997957,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0071540000000001325 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017485949000018763,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015499999999999403 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.019064371000041547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016149999999999776 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "10459df705ed70969d2de33fb82287d6534d8803",
          "message": "Remove needless value",
          "timestamp": "2026-05-08T13:48:51+09:00",
          "tree_id": "a5d62e83956bb46e8db9f009b082e5de1212fa9b",
          "url": "https://github.com/komainu8/groonga/commit/10459df705ed70969d2de33fb82287d6534d8803"
        },
        "date": 1778215960443,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3957196199999373,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017684000000000186 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2985037290000321,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017642000000000435 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015252761999988707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003700000000000092 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02434706600004688,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042999999999993044 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.451942430999992,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00024100000000024102 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25300476199993227,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005637000000000017 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1500943780000341,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005640999999999868 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01650706300003435,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016100000000001946 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01728325499999528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016239999999998755 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06550411900002473,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0062910000000005045 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06851769800002216,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006652999999999604 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017501871999968444,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014850000000000696 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017224515000009433,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015489999999997728 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "74c39f4e3ea55c69d6c7adfde11099fd8c16864f",
          "message": "ci msys2: add support for clamg64\n\nNote that this CI fails at this commit.\nA fix will be provided in the following commits.",
          "timestamp": "2026-05-08T15:40:15+09:00",
          "tree_id": "c20d59f1f06036fd9b9a350b5fcfd2f1617fd591",
          "url": "https://github.com/komainu8/groonga/commit/74c39f4e3ea55c69d6c7adfde11099fd8c16864f"
        },
        "date": 1778223038103,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3808183829999052,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015098999999999835 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.3077001070000165,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017295999999999728 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014722959999971863,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033900000000008923 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015766018000022086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003880000000002215 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5343036919999804,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00024400000000002198 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25640729000002693,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007778000000000257 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.15737684500010118,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007969999999999866 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017037412999968637,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019090000000001883 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01649145200002522,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001674999999999649 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06660226999986207,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006556000000000187 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06790750099997922,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007677999999999352 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01766285999997308,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018670000000006737 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01794179100005522,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001604000000000133 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9795bb5bbf63b5d24511accd01c60e37c3d1e5e2",
          "message": "ci msys2: add a patch to fix build error for XSimd",
          "timestamp": "2026-05-11T10:41:22+09:00",
          "tree_id": "29d10d46e7dd40481eeb8ab6a1e82b338ff5f03a",
          "url": "https://github.com/komainu8/groonga/commit/9795bb5bbf63b5d24511accd01c60e37c3d1e5e2"
        },
        "date": 1778464244661,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38332974399997966,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014593999999999746 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2948172510000404,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016132000000000285 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015637006000019937,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039200000000000346 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015891881999891666,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003949999999994791 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4811365620000743,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016500000000022053 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25215646000003744,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006523999999999863 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.15106393400014895,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0064680000000001125 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016028242999936992,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014140000000003594 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01668185799985622,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013789999999998803 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06318090200022652,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006377000000000091 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06901274299980287,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007125999999999383 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02084345299999768,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005124999999999519 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026942837000092368,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015210000000002999 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "db1b3162f358475f7f9717014680be1d13480b3b",
          "message": "Add a missing patch file",
          "timestamp": "2026-05-11T11:14:15+09:00",
          "tree_id": "e18ff12b4c889e7f5ba2643418dcee964ce142e9",
          "url": "https://github.com/komainu8/groonga/commit/db1b3162f358475f7f9717014680be1d13480b3b"
        },
        "date": 1778465898305,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3787276730000144,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014038000000000023 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2808106720000012,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012080000000000646 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01547292900002617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043799999999985517 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02203543399997443,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003540000000001875 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4514635449999957,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002529999999997534 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25294979700001363,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006484999999999741 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.15112321600008727,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006411999999999918 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016222205999980588,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001684999999999992 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017071757999985948,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015740000000001308 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06667255300001784,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006519999999999582 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0725605700000358,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008256999999999848 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02175773500005107,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0054949999999995 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01803511400004254,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018089999999999773 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "00a6b00bf384d7d8d5e53e232b6dfecccf25cf50",
          "message": "doc install: update install procedure for AlmaLinux",
          "timestamp": "2026-05-18T18:56:03+09:00",
          "tree_id": "9d95eade5351c1660aa7fb10e9502f998783e133",
          "url": "https://github.com/komainu8/groonga/commit/00a6b00bf384d7d8d5e53e232b6dfecccf25cf50"
        },
        "date": 1779098638870,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3462724190000017,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013073000000000196 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2696765869998785,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011606000000000422 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015685916999984784,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039800000000020375 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.019103456000038932,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039799999999989844 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.8324355880000098,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002749999999998032 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21762194400014323,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008900999999999964 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14239107999998168,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00815100000000002 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016623187999982747,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017190000000000538 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017496490999974412,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019069999999998255 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05696699600019883,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007871000000000433 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05827469399991969,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009134000000000614 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.021692432999941502,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005847999999999853 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017873227999928076,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018340000000001133 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "397753f41149ca62c5882f7bd3345bde80398637",
          "message": "doc news: add 16.0.5 entry",
          "timestamp": "2026-05-20T11:23:42+09:00",
          "tree_id": "f465fc48501dd77dd8f753d941e0f37613884c80",
          "url": "https://github.com/komainu8/groonga/commit/397753f41149ca62c5882f7bd3345bde80398637"
        },
        "date": 1779244413831,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.358463066000013,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010320999999999914 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.25099962099966433,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007358999999999755 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.017330798000102732,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004380000000001605 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.013329699999758304,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003809999999999647 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.953882957000019,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001970000000000166 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21318001499992079,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008256999999999792 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12383672900011788,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007962000000000247 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.018640922999793474,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020259999999996947 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01904177700021137,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002493000000000023 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060027822000051856,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007445999999999689 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05734268600019732,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008367000000000499 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01952921300005528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018380000000002006 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.019941286000062064,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016040000000000915 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c307be397fc4efe79c292ace45caf3dcfd257f09",
          "message": "doc news: update release date",
          "timestamp": "2026-05-22T12:11:16+09:00",
          "tree_id": "f0367ac7043fcb75a6d117e90b4ccdfa005017cb",
          "url": "https://github.com/komainu8/groonga/commit/c307be397fc4efe79c292ace45caf3dcfd257f09"
        },
        "date": 1779419927594,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3538087579999001,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01354500000000003 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2687869119999391,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010992000000000363 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014716298000109873,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044900000000006046 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015345054999954755,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041599999999997195 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5829588139999942,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00032500000000013074 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21504556899992622,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006014000000000214 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1367739460000621,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005321999999999938 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016219798999998147,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016490000000000948 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016729677999990145,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015150000000001551 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.055404221999936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00714799999999946 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05455274900009499,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00697399999999973 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01693324100006066,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017790000000004469 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018773409000061747,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015469999999999928 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "dd0c79ad8ab9c4af2533932d9f83150074de72c8",
          "message": "doc reference select: add descrption for result_set stage in dynamic column",
          "timestamp": "2026-05-26T18:12:30+09:00",
          "tree_id": "a4d8f6bf2ab5a0bd13176c1fa75d634804007227",
          "url": "https://github.com/komainu8/groonga/commit/dd0c79ad8ab9c4af2533932d9f83150074de72c8"
        },
        "date": 1779787250646,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3653438090000236,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014208000000000193 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2697319000000107,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011801000000000575 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015205898999852252,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003949999999999787 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015582593000090128,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004069999999998797 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4376243760000307,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000182000000000071 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24028115399994476,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0058040000000000175 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14036091299999498,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005256000000000011 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01649385700000039,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015799999999998593 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01670123099995635,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016159999999999786 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060378888000400366,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006212999999999705 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.059160235000035755,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006741999999999915 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.016766211999879488,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016639999999995547 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.0260430319998477,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013659999999999506 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "b67d4246fdb58b8924e69965f6b06c7de490f639",
          "message": "store: clean up dead code\n\nThis code is never executed because we always return on the first line of this function.",
          "timestamp": "2026-06-12T15:28:17+09:00",
          "tree_id": "c8dc660905b23aeb25a6ad77df6145de6f4ddcb1",
          "url": "https://github.com/komainu8/groonga/commit/b67d4246fdb58b8924e69965f6b06c7de490f639"
        },
        "date": 1781246743070,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3653427179999653,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015205000000000163 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2870678260001114,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013869000000000242 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01449552700012191,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003990000000000382 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015244714999994358,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036100000000002797 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.8063843139999562,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00026400000000018076 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21702950099984264,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008486999999999884 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1427648940001518,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008208999999999883 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016003166999894347,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017049999999998733 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017407017999971686,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018079999999999485 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.055203486999971574,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0078050000000003394 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.057918532000144296,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008981000000000045 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01767684299989014,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017940000000002398 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018548478000070645,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018240000000000478 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f06a811a187b0547b16950652cb8e4dca102515e",
          "message": "store: expand cplimn size limit to 1TiB from 256GiB\n\nThis is test.",
          "timestamp": "2026-06-12T15:42:26+09:00",
          "tree_id": "5c793b922c68c5ce9359e5269d2e12d69ea3cf6a",
          "url": "https://github.com/komainu8/groonga/commit/f06a811a187b0547b16950652cb8e4dca102515e"
        },
        "date": 1781247208288,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3866947390000064,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019298999999999927 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26383530599997584,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011899999999999689 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01618034899996701,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004569999999999297 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015933537000023534,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00045100000000064533 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7016761639999913,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003600000000000547 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24501670600000125,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006980999999999904 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1357534019999207,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007374000000000019 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01780616899998222,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016040000000001886 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017132778000075177,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017330000000000678 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06092387699993651,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007874999999999854 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06177005899985488,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007881000000000193 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01803789199999528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017119999999994917 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01779514599996901,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013980000000002601 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0867209255c733dc8491fcbdde16a0895e675f21",
          "message": "store: expand cplimn size limit to 1TiB from 256GiB\n\nThis is test.",
          "timestamp": "2026-06-12T17:01:57+09:00",
          "tree_id": "5b0dcb9cd31acbdc6af1e8a6cb03b4e82b7bd996",
          "url": "https://github.com/komainu8/groonga/commit/0867209255c733dc8491fcbdde16a0895e675f21"
        },
        "date": 1781252660412,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3410490399999162,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007692999999999853 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26088729699995383,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008319000000000062 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01567503999999076,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035200000000003284 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012928180999978167,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00032099999999979367 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.535008591999997,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016200000000007875 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21083887599999684,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006256999999999985 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.11930055399994899,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005407000000000023 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01675306700005308,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00137699999999992 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014055189000032442,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013050000000000561 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060840357000017775,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006167999999999896 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05613547900000526,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006062999999999777 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01724297700002353,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014310000000001544 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01756347499997446,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014769999999995065 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0e99233da98e2d1f4b357777ce71094232fc1e31",
          "message": "Remove garbage",
          "timestamp": "2026-07-06T20:48:50+09:00",
          "tree_id": "ec96ed6c1fae8ce29f8597b51af1f5a980a8cfc9",
          "url": "https://github.com/komainu8/groonga/commit/0e99233da98e2d1f4b357777ce71094232fc1e31"
        },
        "date": 1783339015088,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3986245879999615,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020910000000000123 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2662051469999369,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01164999999999991 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018080576999977893,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004310000000000702 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.020896307999976216,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004200000000000037 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4379476940000018,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003529999999999922 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2448163239999417,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007298999999999584 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14225694199990357,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005630999999999997 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.019121995999967112,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016860000000000208 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022163659999989704,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015509999999996915 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06075543499991909,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006818999999999437 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06790226400005395,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006562000000000456 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.028704788000027293,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018280000000002183 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.028323748000104843,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002536999999999706 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "dd8833b3405a1646645f8461863b2b997e14b56b",
          "message": "Remove garbage",
          "timestamp": "2026-07-06T20:49:09+09:00",
          "tree_id": "ec96ed6c1fae8ce29f8597b51af1f5a980a8cfc9",
          "url": "https://github.com/komainu8/groonga/commit/dd8833b3405a1646645f8461863b2b997e14b56b"
        },
        "date": 1783339220672,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38543569399996613,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01790999999999998 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2763317330000348,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014823000000000197 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.019139247999987674,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004909999999998527 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.020752228999981526,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037599999999993194 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4617825240000002,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00038499999999994095 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24242201699996713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006120000000000084 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14093102500007149,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005473000000000033 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.019303436000001284,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015099999999999558 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.021950035000031676,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015409999999999313 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06089405500006251,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0064999999999997005 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06178605000005177,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007230000000000264 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.026259292999952777,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020099999999997897 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03190929699997014,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023250000000002435 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "37ce66a1ad891a2f87931245f7a9279c3edc7da2",
          "message": "doc news: add missing entries to 16.0.7",
          "timestamp": "2026-07-07T18:13:45+09:00",
          "tree_id": "c56f2e594c8f5e9ebc9be8ccd4b6b45fe09bdc8e",
          "url": "https://github.com/komainu8/groonga/commit/37ce66a1ad891a2f87931245f7a9279c3edc7da2"
        },
        "date": 1783416317903,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.40161625399997547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02192800000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27847810799994477,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014820000000000083 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018268175999935465,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00045899999999976515 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.021119437999914226,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004120000000002455 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5951218010000048,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00039899999999981617 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24760949000005894,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007173999999999778 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14471016799990366,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006026000000000281 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.020348935999948026,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016490000000002614 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022196236999945995,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016120000000001133 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060071595999943384,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006704999999999545 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06830237800016903,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007519000000000081 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02848748000002388,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020210000000000505 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.035786629000028825,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021180000000003696 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "78ee2c875ccdb24b1cdeec5a5e9743f305ff2a5d",
          "message": "ci cmake: stop installing outdated system xsimd\n\nCurrently, we install libxsimd-dev in the \"Install common build dependencies\" step.\nHowever, the system xsimd version in the CI environment is outdated.\n\nAs a result, CMake attempts to use the bundled xsimd instead of the system one.\nThis cause a conflict because the \"add_library\" target for xsimd already exist.",
          "timestamp": "2026-07-09T08:44:18+09:00",
          "tree_id": "d907098a85c5313661b42d54a567d7663c85a6da",
          "url": "https://github.com/komainu8/groonga/commit/78ee2c875ccdb24b1cdeec5a5e9743f305ff2a5d"
        },
        "date": 1783555907791,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3803372659999127,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018874000000000196 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.30254607300003045,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020181999999999645 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.019001747000004343,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038200000000016 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.020867923000082556,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003209999999997104 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5841770429999542,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003469999999997364 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24372276399992643,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005814000000000069 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14302146699998275,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00604799999999997 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.020263112999884925,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001542999999999295 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022169543000018166,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016129999999996425 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06125638100013475,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006783000000000122 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0638195410000435,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007369000000000042 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.027112490000035905,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001984000000000208 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.028762529999994513,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018020000000001923 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "9be456960e4c2a2d4d4e434e9faa07bd3948c00c",
          "message": "ci arch-linux: use bundled Blosc2 instead of system",
          "timestamp": "2026-07-10T11:52:12+09:00",
          "tree_id": "bed499717b00a625408b442dff6ec2f1077a2762",
          "url": "https://github.com/komainu8/groonga/commit/9be456960e4c2a2d4d4e434e9faa07bd3948c00c"
        },
        "date": 1783652432009,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4033451980001246,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.021503000000000327 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2865916090001974,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01629200000000025 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018713324000032117,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044200000000005346 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.021260741999867605,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003970000000002305 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4346788240000024,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00044000000000013473 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2426292330000024,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0054619999999998 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14169701299988446,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005360999999999949 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.020131265999907555,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013960000000002304 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022612716000253386,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017740000000002198 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06278373199984344,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006069999999999409 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06395760900011283,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007289999999999908 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.025741001999904256,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021890000000000243 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03005909600005907,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001687999999999773 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "6fa53a54afa088f555c091c43653ce76f4c0d897",
          "message": "ci arch-linux: use bundled Blosc2 instead of system",
          "timestamp": "2026-07-10T12:23:32+09:00",
          "tree_id": "ce60a7e5f2b687c761c9b399ba216282cdd70ba2",
          "url": "https://github.com/komainu8/groonga/commit/6fa53a54afa088f555c091c43653ce76f4c0d897"
        },
        "date": 1783654789623,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38237278700000843,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017965000000000064 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28485922899994875,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016760000000000025 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018629971999985173,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035699999999971865 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.029896479000001364,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044399999999988893 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.538139344000001,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00039500000000006197 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2453356179998991,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007743999999999876 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14177195500002426,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0060949999999998505 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.019640850000087084,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001555000000000084 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.026618008000014015,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015970000000002926 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06233513000000812,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0068290000000000295 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06565916700009211,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0075849999999989814 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.028153895999992073,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019310000000004601 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03247223900007157,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026959999999993656 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "918369bfb2a9bdebcfd21aa20c9a86f44cd9504d",
          "message": "Add comment",
          "timestamp": "2026-07-10T15:04:59+09:00",
          "tree_id": "d89735d438647cccc5e5cf64c10c5f69191bcb6f",
          "url": "https://github.com/komainu8/groonga/commit/918369bfb2a9bdebcfd21aa20c9a86f44cd9504d"
        },
        "date": 1783663709816,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39468783299992083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019749999999999934 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28693730700007336,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016775000000000567 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01823895799998354,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036400000000047505 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.020880001000023185,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037799999999954537 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4571091669999987,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00037400000000004097 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24277409400002625,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00613199999999986 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.140581257000008,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006162000000000181 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01979149799996094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016019999999999368 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.02934937100002344,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015640000000002596 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060374872999886975,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006011000000000044 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.062095338999938576,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006992999999999416 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02850692499998786,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001834999999999698 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.029542321000008087,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018580000000003316 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e9e0875d46bba8832428ce27425805c0aeefe4bb",
          "message": "Fix typos and grammar issues\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2026-07-10T18:13:33+09:00",
          "tree_id": "095e66a75294310e8f8c580319b45b6b572e5c7a",
          "url": "https://github.com/komainu8/groonga/commit/e9e0875d46bba8832428ce27425805c0aeefe4bb"
        },
        "date": 1783676361320,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38790941400003476,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018433999999999715 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26811127699994586,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011948999999999849 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.0186026059999449,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004189999999999472 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.024101920999953563,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046000000000001595 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4368443740000316,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00020700000000001273 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25269012699988025,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005611000000000074 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1526334620000398,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006134000000000139 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.019334857000046668,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015010000000000578 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022701755999946727,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00163399999999983 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.059032291999926656,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0061349999999994465 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0641961659999879,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006579999999999586 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02645669300005693,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016579999999998263 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03884322099992232,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026420000000003385 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "8367911a13438a7d33fffe81efab8058fe05a2dd",
          "message": "doc news: update release date and version\n\nBecause the 16.0.7 release failed due to build error.\nWe resolved the build error, so we will re-release Groonga as version 16.0.8.",
          "timestamp": "2026-07-13T10:51:26+09:00",
          "tree_id": "b9e57d1ea388567636b39d0f20037eef08421431",
          "url": "https://github.com/komainu8/groonga/commit/8367911a13438a7d33fffe81efab8058fe05a2dd"
        },
        "date": 1783908362872,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38274260599996524,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01750099999999985 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2890890799999397,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016612999999999933 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01982718600015687,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003270000000000217 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.025024191000056817,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004589999999999872 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4692512100000386,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00022799999999997822 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24688040699993508,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006520000000000359 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14082865400018818,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005570999999999743 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.02045926400001008,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015509999999999413 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.02209764599990649,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015700000000002934 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.061781808999967325,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006576000000000068 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06338993300016682,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007597999999999883 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.028246654000099625,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001955000000000068 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.034207932000072105,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025299999999999767 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a940673f6a87652ad14ce6d9ac52435a8eecfad0",
          "message": "store: remove unused but set variable\n\nhttps://jira.mariadb.org/browse/MDEV-39881\nSee also: https://github.com/MariaDB/server/pull/5303\n\nPatched by Daniel Black. Thanks!!!\nCo-authored-by: Daniel Black <daniel@mariadb.org>",
          "timestamp": "2026-07-14T16:35:05+09:00",
          "tree_id": "9ba0f5d91c9461c34ad992284dd45a3b92fc117c",
          "url": "https://github.com/komainu8/groonga/commit/a940673f6a87652ad14ce6d9ac52435a8eecfad0"
        },
        "date": 1784015441941,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3885172530000318,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018896999999999803 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27080403800005115,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012938999999999742 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.019091352000032202,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043899999999963413 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.021240402000046288,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037299999999973465 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6687315030000036,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0005460000000000187 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24979082799990238,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007873000000000102 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1454496730000301,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008155999999999969 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.02011900700000524,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001882999999999968 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.026036785999963286,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001638000000000167 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05799131099996657,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007440999999999934 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0600345999999945,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007773999999999892 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0216073119999578,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00179200000000021 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03084217800000033,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020339999999999525 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "06875e04a60c0f652686670699eb90b3e8950e5c",
          "message": "string: merge character types when using multiple normalizers\n\nFix: GH-2853\n\nThis is a limited fix.\n\nCurrently, ctypes are merged only in a limited case.\nSpecifically, ctypes are merged only when the number of characters\nin the first normalized result is equal to the number of characters\nin the latter normalized result.\n\nIn other words, this works only when NormalizerTable performs\nnormalization without changing the number of characters.\n\nThe latter normalizer is NormalizerTable, and users can define any\nnormalization pattern in NormalizerTable.\n\nIt is difficult to handle all such cases with single implementation here.\nTherefore, we currently support only the simple case.\n\nReported by askdkc. Tanks!!!",
          "timestamp": "2026-07-28T17:57:24+09:00",
          "tree_id": "1bf36d05160ee44f8bd28958957c137a6b9abe1a",
          "url": "https://github.com/komainu8/groonga/commit/06875e04a60c0f652686670699eb90b3e8950e5c"
        },
        "date": 1785229545629,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.40711327700012134,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02080200000000018 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2784179220002443,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014071999999999751 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018638548000012634,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003800000000003245 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.020945630000142046,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003340000000002785 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4293672269999433,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003800000000000747 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2503500020000047,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006363000000000035 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1434880989999101,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0066560000000000785 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01952206299995396,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001562999999999995 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022644649000085337,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001627000000000045 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06051181699990593,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006659999999999888 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0630398900000273,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006969999999999782 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02891923799995766,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019140000000000823 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.027742490000036923,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018160000000000398 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0a0e9677f8c49a2627786c4f3de0aaa09b586923",
          "message": "Mearge types only when previous type contains GRN_CHAR_BLANK",
          "timestamp": "2026-08-03T17:16:22+09:00",
          "tree_id": "01712ce51c13ddb86e8d38da4376c88c333304e8",
          "url": "https://github.com/komainu8/groonga/commit/0a0e9677f8c49a2627786c4f3de0aaa09b586923"
        },
        "date": 1785745547628,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.32526485999989063,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0076219999999998095 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.23751007399999935,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00593299999999998 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011325841000086712,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038499999999999646 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012369500000090738,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003899999999996684 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.692936949,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00031499999999987094 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2014200869999172,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005654999999999993 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12387313299996094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00427899999999988 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012858724000011534,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013519999999997978 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.018009505000009085,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001274999999999804 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05441293899991706,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005664000000000238 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.055868290000034904,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005922999999999692 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01817439599994941,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015589999999997411 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.020717818000093757,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014380000000005777 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ce3e240779a5a92eb73a4e9084f090d59be64883",
          "message": "Mearge types only when previous type contains GRN_CHAR_BLANK",
          "timestamp": "2026-08-03T17:27:00+09:00",
          "tree_id": "cb445dd7621f6cd0dd1c06ffe7e51860df99d0dc",
          "url": "https://github.com/komainu8/groonga/commit/ce3e240779a5a92eb73a4e9084f090d59be64883"
        },
        "date": 1785746083645,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3663940000000707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014842999999999856 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2672765750000963,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011615999999999738 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015387169000007361,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005699999999999039 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015910536999911074,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005620000000000069 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.877069081000002,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003160000000000107 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22414237399988224,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00891799999999987 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14461421299995436,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008188 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017266496999980063,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019759999999998668 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017261570999949072,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017929999999996282 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0609997849999786,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009031999999999873 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06697625399988283,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009387999999999341 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0221656300000177,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023930000000003393 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.028656447999935608,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002896000000000565 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "61c45b5f7d389f351abb7fc3eecb06f28a87faf0",
          "message": "Use more suitable tests",
          "timestamp": "2026-08-03T17:44:46+09:00",
          "tree_id": "484e9f3efd6be723bf8015b0269eae471a91d305",
          "url": "https://github.com/komainu8/groonga/commit/61c45b5f7d389f351abb7fc3eecb06f28a87faf0"
        },
        "date": 1785748219729,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3758206259999497,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01637299999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.279144176999921,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013464999999999505 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.019135891000132688,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005289999999998352 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.021612957000002098,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005310000000000592 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.9679801730000008,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003019999999996359 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.25174580599980345,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008824000000000012 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14540156299995033,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007609000000000143 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.020042807000208995,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001738000000000045 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.023269110000001092,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018670000000005071 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06125062200032971,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007409000000000332 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06539025899996886,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008202999999999933 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.029433515000050647,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002262999999999765 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.031124390000172752,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029370000000003005 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c9cd961a4f9f851248a4f7a5d8fcc9bfdfeb66c6",
          "message": "Fix typos",
          "timestamp": "2026-08-03T18:22:08+09:00",
          "tree_id": "491d6b36704583f67cd9c30937136c68c186367c",
          "url": "https://github.com/komainu8/groonga/commit/c9cd961a4f9f851248a4f7a5d8fcc9bfdfeb66c6"
        },
        "date": 1785749357333,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3888044250000462,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017672999999999994 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2639517679998846,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011380000000000029 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018655641999970385,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004900000000001015 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02074570299998868,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00032999999999994145 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4072415509999985,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00020199999999986895 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24686895300004608,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005752999999999925 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14188403700001118,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005200999999999817 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.0199672059999898,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016100000000003056 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022767928000007487,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001678999999999986 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0612693919999856,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006356999999999724 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06250262700001485,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0065589999999997595 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0273677179999936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001997999999999528 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.029957901999921432,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018539999999999945 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "79d6fc313400e7f9f43261021b6a18556373fefe",
          "message": "Update expected values",
          "timestamp": "2026-08-04T15:36:06+09:00",
          "tree_id": "53b540244d9197b73a54341d07475848ab3570cd",
          "url": "https://github.com/komainu8/groonga/commit/79d6fc313400e7f9f43261021b6a18556373fefe"
        },
        "date": 1785825863829,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.391803740000114,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019119999999999943 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2745400450000943,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0141319999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018629070999963915,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040699999999982417 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.020735499000068103,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003329999999999167 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.451241259000028,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00014399999999994972 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2510387910000986,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00678899999999974 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1408344689999126,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005885000000000279 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.020005271000002267,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015610000000002011 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.02229450900000529,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001560999999999979 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06020415999995521,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005995999999999668 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0599990659999321,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007018999999999748 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02631354999988389,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001544000000000434 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.029748548999918967,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002021999999999635 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "d1f668b67c38682c9dd6b9e2727bed28c0e5d9b9",
          "message": "normalizers: add support for Unicode 17.0.0",
          "timestamp": "2026-08-04T16:29:07+09:00",
          "tree_id": "0ed90f53294810e7eaa984ab28eb04103315762a",
          "url": "https://github.com/komainu8/groonga/commit/d1f668b67c38682c9dd6b9e2727bed28c0e5d9b9"
        },
        "date": 1785829029471,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36645415700013473,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014697000000000016 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26856956100004936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01085200000000014 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018892496000034953,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000469000000000136 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.022953579000386526,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003749999999999587 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6996216090001326,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001710000000001155 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.20428072200002134,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007516999999999829 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13545957600013026,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006516000000000105 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.019923812000115504,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015870000000001439 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.023657259999708913,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017140000000001598 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.056042718000071545,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007149000000000405 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06916837100015982,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007454999999999684 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.025305977000016355,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018630000000006142 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.030538165000052686,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002077000000000162 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "912733033ccabc7780a14bc125740e7bc5598e55",
          "message": "normalizers: add support for Unicode 17.0.0",
          "timestamp": "2026-08-04T17:15:55+09:00",
          "tree_id": "3f6c91eea60ecc36cef600e257d4b7e7eb2f2f21",
          "url": "https://github.com/komainu8/groonga/commit/912733033ccabc7780a14bc125740e7bc5598e55"
        },
        "date": 1785831711107,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3979269619998149,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02076600000000009 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2687459150000109,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010906000000000193 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016093540000042594,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042299999999984017 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016059997999946063,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003469999999998752 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5410459980000155,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000260000000000038 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2387407929999199,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006613999999999912 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13907685299989225,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005811999999999873 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016947117999961847,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00165499999999974 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01717001200006507,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001552000000000081 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06333888699998624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007118000000000083 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06542987400001721,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0077359999999991325 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.024847339999951146,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018719999999998183 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02833885599994801,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025339999999991203 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "400b80d142e04511a56399c968053fb24291d803",
          "message": "Rename the loop index to avoid shadowing the outer loop index (\"size_t i\")\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2026-08-05T10:44:48+09:00",
          "tree_id": "d4e8e9d67eb87c3852aa04fe15ff51750b829b6c",
          "url": "https://github.com/komainu8/groonga/commit/400b80d142e04511a56399c968053fb24291d803"
        },
        "date": 1785894744625,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3931074809999018,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01897300000000013 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26176098399997727,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011519000000000723 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.018847128000061275,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042299999999984017 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.021002442000053634,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00048000000000078535 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3925719769999887,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018499999999990746 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2471170910000069,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006087000000000134 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1417396649999887,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005849000000000271 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.02002073900001733,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016309999999999103 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022688010999956987,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016150000000001163 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060254798000073606,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006008000000000124 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06295502800003305,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007170999999999733 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.026754666999920573,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002137000000000139 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.030575066999972478,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001880999999998828 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "dd3b60cc8c48e00657d2b6d96ae4b787cb23b402",
          "message": "Fix  grammar/clarity issues",
          "timestamp": "2026-08-05T10:52:52+09:00",
          "tree_id": "5de4978099a9254caa3c230e9ba8b93cea98c957",
          "url": "https://github.com/komainu8/groonga/commit/dd3b60cc8c48e00657d2b6d96ae4b787cb23b402"
        },
        "date": 1785896025068,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38444499899998164,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017174999999999968 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27674480499985066,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014734000000000025 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.023205885999971088,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004249999999998977 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02034988899987411,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003659999999996444 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3688951799999813,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00024200000000001998 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24570860000005723,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0053429999999998895 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13939053499996135,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004808000000000007 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01959644699996943,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016540000000000998 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022171253000010438,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001474000000000114 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05737433300009798,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005654000000000159 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06203986000008399,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006066000000000404 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02675519400003168,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016999999999999238 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.013753650000012385,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015729999999999078 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "dc9513e85733a07637b4fc7a87408d7dbbe13cc6",
          "message": "Fix incorrect emoji",
          "timestamp": "2026-08-05T10:54:44+09:00",
          "tree_id": "1779c44a7d7da3b45943f63a809ab32ea76d6b59",
          "url": "https://github.com/komainu8/groonga/commit/dc9513e85733a07637b4fc7a87408d7dbbe13cc6"
        },
        "date": 1785897664687,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.37337078999991036,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016633999999999982 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.3087247869999601,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0198219999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016800520999993296,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004340000000000177 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016479016999994656,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00047200000000008346 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6527879429999643,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017799999999998373 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22949677099995824,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006402999999999964 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1401112820000776,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006315999999999905 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01779440399991472,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015979999999997663 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017436761999988448,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014129999999998866 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0647582609998949,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007519999999999832 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06343643600007454,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008977000000000068 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02733476499997778,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019190000000001706 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02621800299999677,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020549999999999458 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e47925c4c33fb8a06943dfb61bd54cbc7b7f1d4d",
          "message": "doc news: add 16.0.9 entry",
          "timestamp": "2026-08-06T17:54:40+09:00",
          "tree_id": "43570f863ebf32922202b9587eac827487ffe590",
          "url": "https://github.com/komainu8/groonga/commit/e47925c4c33fb8a06943dfb61bd54cbc7b7f1d4d"
        },
        "date": 1786007688888,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39392733499983024,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01862100000000022 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2668774490003898,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011792999999999915 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.019145059999914338,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004390000000000782 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.02236727499985136,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00050200000000028 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7406849420000299,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001649999999996099 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24958277400014595,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006912000000000085 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14206906500010064,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005690999999999641 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.019643821000045136,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017999999999999683 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.022927680999941913,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020030000000001713 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05742324799984999,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006992999999999999 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06870365099985065,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007452999999999987 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.030129117000001315,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002195999999999948 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03249111399998128,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026670000000002525 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "1bd128169be5066e0be444f058212d31fffe73c8",
          "message": "column: add a LRAGE flag",
          "timestamp": "2026-08-06T21:01:54+09:00",
          "tree_id": "5de2c58bfd0d9edf3f03c0303da4c69110bb687c",
          "url": "https://github.com/komainu8/groonga/commit/1bd128169be5066e0be444f058212d31fffe73c8"
        },
        "date": 1786018181852,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3667356689999792,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014540999999999776 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.276478099999963,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011998000000000147 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014829118000079688,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003760000000000707 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015533548999997038,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00045300000000000895 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.481342428000005,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016900000000000248 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21455746600003067,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006412000000000015 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13561569700004839,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005405000000000243 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016448745999980474,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015759999999995777 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016773529000033705,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014589999999994607 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05689447600013864,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006968000000000196 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0626871359999086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007173999999999403 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.023181952000015826,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016400000000000858 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.027578227000049083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017939999999998513 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "68a52ec7e1852b71c3da171d4423674257b0a5f9",
          "message": "column: add a LRAGE flag\n\nThis change only adds a LARGE flag.\nThe actual expansion of the column size limit is not implemented yet.",
          "timestamp": "2026-08-07T16:22:35+09:00",
          "tree_id": "328e1e203c842a98baf348a2096f8138d6a3c919",
          "url": "https://github.com/komainu8/groonga/commit/68a52ec7e1852b71c3da171d4423674257b0a5f9"
        },
        "date": 1786087809345,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3690701540002692,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013731000000000104 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2627418070001113,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011263999999999857 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016296150000016496,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039899999999981617 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015576347000092028,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00039000000000030677 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4202001160000464,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016799999999977944 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24588947999984612,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005461999999999884 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1393942499998957,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005244999999999805 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01646192400005475,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016490000000004557 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01675531000000774,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015859999999999763 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.058950867000135077,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005803000000000155 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.060512435000191545,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006472999999999951 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.022115620000136005,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001922999999999675 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.030213630999924135,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001754000000000061 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0bbfa90fa2556c7a575801e2b4c87d3857c30c35",
          "message": "Increment the number of elements for data column",
          "timestamp": "2026-08-07T16:47:52+09:00",
          "tree_id": "6ae3a8ce459fe165a9f84f6ea8c0d286fe58e6a6",
          "url": "https://github.com/komainu8/groonga/commit/0bbfa90fa2556c7a575801e2b4c87d3857c30c35"
        },
        "date": 1786089189953,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.2274725190004574,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010635999999999882 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.17461803800006237,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008523000000000003 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.009132988000033038,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00022400000000022402 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.009537828000134141,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00025500000000011624 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 2.1773787650000713,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000270000000000048 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.1364677690002054,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005197000000000035 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.09374476199991477,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00482200000000009 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.010672807000105422,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0011309999999999654 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.010383121000131723,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0010529999999999984 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.03959976799967535,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006205000000000099 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05115114600016568,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0061110000000001025 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.013103283000077681,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013520000000002141 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.014243146999888268,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001433000000000434 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c72b3905c3bda6e4856cf1a5f791ab050e2fbf42",
          "message": "Update expected value",
          "timestamp": "2026-08-07T21:50:59+09:00",
          "tree_id": "ad74b585e767da3887a26fd9e9bff8b3462b8007",
          "url": "https://github.com/komainu8/groonga/commit/c72b3905c3bda6e4856cf1a5f791ab050e2fbf42"
        },
        "date": 1786107593672,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.2873206029999551,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010277000000000105 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.22597172600006843,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009615999999999986 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011738629000035417,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00031899999999993045 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012177149999985204,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033500000000008523 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.635953282999992,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018800000000018802 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.17872963900001082,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004959000000000061 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1157921390000638,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004718000000000014 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012981077999967283,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012959999999997696 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.012946314999993547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012499999999998623 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05107751999997845,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006116000000000482 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.057909456999993836,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006439999999999613 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017009953000012956,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001373999999999792 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.020540327000020397,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001506999999999925 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ee0e08778537518c4cfb9e62b8126f2c35c8f856",
          "message": "Add missing mecab",
          "timestamp": "2026-08-10T10:37:41+09:00",
          "tree_id": "02824d7d4f1336b4d4be007d3f4bd024e2194666",
          "url": "https://github.com/komainu8/groonga/commit/ee0e08778537518c4cfb9e62b8126f2c35c8f856"
        },
        "date": 1786326171952,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3828139410000233,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016065000000000024 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28548045200003,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0156700000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016055085000004965,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004259999999998154 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015936804000006077,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004349999999999077 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.432570711000011,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016999999999997573 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2450287839999703,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0065919999999999035 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13991187999997123,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005764999999999992 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017304244999962748,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001892000000000199 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017273225999986153,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017429999999998558 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0617831909999893,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006929000000000171 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06384386900001005,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006797999999999166 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02294138600001361,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001686999999999772 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.029529650999961632,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002539999999999265 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e2cd9b025e24c80bccf16a8ba50e285c915d668c",
          "message": "sore: hogehoge",
          "timestamp": "2026-08-12T13:49:46+09:00",
          "tree_id": "cf9ec22b94af80f652f40970ae39d0a26e8d9544",
          "url": "https://github.com/komainu8/groonga/commit/e2cd9b025e24c80bccf16a8ba50e285c915d668c"
        },
        "date": 1786510748707,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4161249530001214,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022906000000000037 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2784254629999623,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01415800000000017 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01664700300000277,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007140000000000479 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016392276000033235,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00047499999999997544 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.9538950029999569,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00025700000000011824 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24803725999993276,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00931700000000002 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14535028700004204,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00811500000000015 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017707892999965225,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019419999999996662 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.018038786999909462,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002050000000000135 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06483847700008027,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007934999999999914 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06809812000005877,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008876000000000328 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02704726000001756,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003214999999999857 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025924770999949942,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003289000000000236 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0affdeda1df6e63a7e93297732e142f246ff4c86",
          "message": "abc",
          "timestamp": "2026-08-12T16:23:17+09:00",
          "tree_id": "a13a1dd919779bb0d6e9a9d94d844c3a2ed3e9c9",
          "url": "https://github.com/komainu8/groonga/commit/0affdeda1df6e63a7e93297732e142f246ff4c86"
        },
        "date": 1786519640092,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36775902900001256,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00887999999999986 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26478888200000483,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007265999999999939 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.012323275999904126,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044099999999969164 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.013936044999979913,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038800000000005497 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7374029190000329,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00023799999999996047 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23117453799989107,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005820999999999854 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13018351799991024,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004804000000000003 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01335450500010893,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013599999999998474 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013897278000058577,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013090000000003238 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.055150696999930915,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004970000000000058 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06180206200002658,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0056950000000003664 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.020399305999944772,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001792000000000002 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02170440400004736,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016190000000002591 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "00cdb0d2809323946e2c980c7446ba1215be0bd3",
          "message": "sore: use a one partition when segment is full",
          "timestamp": "2026-08-12T16:24:07+09:00",
          "tree_id": "a13a1dd919779bb0d6e9a9d94d844c3a2ed3e9c9",
          "url": "https://github.com/komainu8/groonga/commit/00cdb0d2809323946e2c980c7446ba1215be0bd3"
        },
        "date": 1786519922736,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3974656549999622,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01895800000000017 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.3045942819999823,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020877000000000173 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01566145799995411,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004309999999998204 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.017549509999980728,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004779999999996176 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.671774389999996,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002639999999997644 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24996527400014656,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007453999999999961 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13899112699999705,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005834000000000561 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.0163899169999695,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00170300000000001 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016781316999981755,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00154399999999974 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06253923799999939,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006593000000000349 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06710669500000677,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007360999999999951 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.025501434000091194,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001823000000000241 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.031018615999983012,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0022119999999996587 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "ae276b99fc578cca5e65b3d21416f546dc22d650",
          "message": "column: add a LARGE flag (#2873)\n\nThis change only adds a LARGE flag.\nThe actual expansion of the column size limit is not implemented yet.\n\nThe vector column is out of scope for this change.",
          "timestamp": "2026-08-12T09:23:39+09:00",
          "tree_id": "f2a979cc77d4e431eea71ff5eadf741491281665",
          "url": "https://github.com/komainu8/groonga/commit/ae276b99fc578cca5e65b3d21416f546dc22d650"
        },
        "date": 1787551229063,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.40435382100002926,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020849000000000367 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2654065059999766,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012240000000000084 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01577074200002926,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042500000000009197 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015642423000031158,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003989999999999827 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5881464039999855,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001979999999998927 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24454769900017936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006913999999999934 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1396390970001562,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006302999999999517 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.008351441999991494,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015009999999997525 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016960531999984596,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016720000000001178 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06267719900000657,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007386999999999991 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.060643890000051215,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008246000000000753 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02482348900002762,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002758999999999484 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02675439299991922,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023529999999994944 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "2d87178035e5a5beff3d7a641d866d25cc082ecc",
          "message": "ii: fix crash when allocation a new segment fails\n\nThe error message refers to \"b->header.buffer_free\".\nHowever, \"b\" is uninitialized when the error message is generated.\n\nTherefore, we use maximum segment size instead of \"b\" in error message.",
          "timestamp": "2026-08-27T12:24:46+09:00",
          "tree_id": "fb35d21cd9cfe4fa75e4f8792ae0753bd3ab59d4",
          "url": "https://github.com/komainu8/groonga/commit/2d87178035e5a5beff3d7a641d866d25cc082ecc"
        },
        "date": 1787801710896,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.34703719300011926,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013029999999999903 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2632972549997703,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010485000000000327 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01544863300000543,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046499999999971564 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015306070999940857,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004519999999997859 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5933465790000128,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018199999999998773 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21673267000028318,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007719999999999949 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14413230600041516,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007250999999999869 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016411505999940346,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001522999999999941 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017397194999944077,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019209999999997562 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05716231900021285,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007721999999999757 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.059059184999796344,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007916000000000173 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.03954179699996985,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003310999999999953 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02355596899997181,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001787000000000094 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "3bb4b94ec772700cb9dd41e4dd25e4ba603b89b0",
          "message": "fix crash when allocation a new segment fails",
          "timestamp": "2026-08-27T14:26:19+09:00",
          "tree_id": "972d3068259635ffeb9fc237a61e668bcd52d3ab",
          "url": "https://github.com/komainu8/groonga/commit/3bb4b94ec772700cb9dd41e4dd25e4ba603b89b0"
        },
        "date": 1787808636444,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39152559399997244,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018157999999999702 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27021164099988937,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01276599999999975 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01544025999993437,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004060000000003505 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015955170000097496,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043899999999985617 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4576231240000084,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018899999999974493 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24655366500007858,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006753999999999927 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14120417700007692,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005553999999999865 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016635580999945887,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015080000000002869 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01732383299997764,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015540000000001664 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05811495699998659,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006578000000000056 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06752324099994667,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007925999999999794 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.022517889999960516,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017290000000000916 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02514968899993164,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018460000000001253 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "b75401cb76883f2af70d9f404ce199ae0f05b79d",
          "message": "Made the dependency package definitions consistent with those of MINGW-packages/mingw-w64-groonga/PKGBUILD",
          "timestamp": "2026-08-28T09:56:00+09:00",
          "tree_id": "b4d8162e966311b56d8a23e6d956585d63244a54",
          "url": "https://github.com/komainu8/groonga/commit/b75401cb76883f2af70d9f404ce199ae0f05b79d"
        },
        "date": 1787879128208,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39421140700017077,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017391999999999908 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2954047330000549,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018747999999999848 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015790213999935077,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046400000000001995 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01605838800003312,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003769999999994056 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5810720359999095,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0003539999999998267 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2464699140000448,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0075920000000002374 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14141591100019468,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006911000000000417 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016669559000092704,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001846000000000264 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.0172374139999647,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017689999999999095 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0616752080002243,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0071199999999999875 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06711839299987332,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008085000000000703 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02558544700002585,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002684000000000075 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024223372999813364,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019799999999997042 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "6ed1c5c765cba99ab9961bf714f7211856e9034c",
          "message": "aaa",
          "timestamp": "2026-08-28T14:17:42+09:00",
          "tree_id": "1fe6d7a6278b196768a68a772f7b18c0c8393800",
          "url": "https://github.com/komainu8/groonga/commit/6ed1c5c765cba99ab9961bf714f7211856e9034c"
        },
        "date": 1787894489179,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3927447759998586,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019127999999999812 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26383567899961236,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011658999999999864 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015318739000008463,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004429999999999712 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015803100999960407,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003919999999998647 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6168414640000037,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00022299999999977893 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24452703199983716,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006769000000000289 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13897619899989877,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006466999999999945 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017690401999857386,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018769999999999343 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016896834000021954,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013990000000002334 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05953636100002768,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0069940000000000835 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06351635200007877,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007620000000000737 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.023198785000090538,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002103999999999301 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024448857000152202,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020150000000000168 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "94c8f4b134cb735c8e152d984a2a4a33cc56d56e",
          "message": "Reduce copy flag",
          "timestamp": "2026-09-11T18:25:35+09:00",
          "tree_id": "6d7c81bd15ae61b84c695f1ca4c2122fac28e632",
          "url": "https://github.com/komainu8/groonga/commit/94c8f4b134cb735c8e152d984a2a4a33cc56d56e"
        },
        "date": 1789120917723,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35245409299977837,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013648000000000243 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2774982469998122,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011155999999999888 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01517667599989636,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004670000000001895 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015593649999914305,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004040000000000432 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6864290930000152,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001980000000001425 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.21022895299984157,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007968000000000003 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13857665200021074,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006564999999999904 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016709690000084265,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001615999999999923 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017039619999991373,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001532000000000061 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.053916577999757465,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0076350000000005025 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06068667200008804,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008240000000000303 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02330523700015874,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00231799999999982 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.027611964000129774,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024170000000002245 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e1103d4c2cdf5804aca62d0d6aaa6e829feae20f",
          "message": "Use LARGE flag in data set value and get value",
          "timestamp": "2026-09-14T18:31:01+09:00",
          "tree_id": "f7a4c4b38bf0f07ed6ad2e8940ccd19b06be2b9b",
          "url": "https://github.com/komainu8/groonga/commit/e1103d4c2cdf5804aca62d0d6aaa6e829feae20f"
        },
        "date": 1789378571755,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3058785540000599,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006679999999999929 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2272009609999941,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00548800000000009 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.010978797999996459,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003270000000000217 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.013329244999994216,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00033700000000001784 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4259136580000131,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00015100000000005387 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.1853329859999917,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005098999999999805 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10643676199998708,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0041080000000000005 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012537056999917695,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012410000000000615 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016675375999909647,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014129999999999837 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04257165199987867,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004387000000000092 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04555072500005508,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00488199999999997 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01814446099996303,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014849999999995839 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.020951712000055522,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001540000000000069 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "85703b06839841edcb6fba64ea1f28ddd545a83b",
          "message": "ja: use COLUMN_LARGE when ja created\n\nCurrently, this flag has no effect even when set.\nThe handling will be implemented in a subsequent change.",
          "timestamp": "2026-09-15T11:35:53+09:00",
          "tree_id": "555b70ba65f763fcdb3ffe40e8be92967cded2a1",
          "url": "https://github.com/komainu8/groonga/commit/85703b06839841edcb6fba64ea1f28ddd545a83b"
        },
        "date": 1789440507684,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.21271783699995694,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009523000000000045 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.160271600000101,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007481999999999933 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011501524000038899,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00027300000000007874 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.009157433999973819,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002319999999998712 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.2999423810000508,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006650000000000822 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.3170285130000252,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007709999999992445 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3378582480000318,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019899999999994922 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.12957589300003747,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004968999999999987 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.08012055099999316,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004369999999999957 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.010121647000005396,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0011629999999999696 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01033012699997471,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0010680000000001105 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.3215375350000045,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0031870000000008836 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.32039829500001815,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027909999999984336 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.037435658999811494,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00627300000000014 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05296262500019111,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00706899999999934 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.015015721999930065,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001650999999999403 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017348842999922454,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001982000000000289 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.31210611900007734,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002857000000001053 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.3247094810000135,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002812000000011361 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f17cee9d5501d30cff48eb360c40fabfd48f81b9",
          "message": "Fix style",
          "timestamp": "2026-09-15T11:40:38+09:00",
          "tree_id": "295c34ff725d2958e727f04838015d8fe902fd19",
          "url": "https://github.com/komainu8/groonga/commit/f17cee9d5501d30cff48eb360c40fabfd48f81b9"
        },
        "date": 1789441062255,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.2196702870000422,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00925699999999996 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.1592333330000315,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006982999999999975 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.010150633000080234,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00023100000000000898 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.009213527000042632,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002219999999999861 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.29163145299992266,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041599999999747395 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.2961511390000169,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046099999999676955 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 0.9734859640000195,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002099999999986002 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.1281611640000051,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003437000000000065 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.08008326499987106,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029489999999999517 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.010174174000098901,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009870000000000156 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.010021423000011964,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00087199999999997 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.300907809000023,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002222000000000418 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.30106530000000475,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024440000000024997 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.03500170699987848,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006021999999999861 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04282058399996913,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006271000000000068 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.014527996000083476,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016530000000000572 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.015495085999930325,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001298999999999495 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.3036523310000234,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027349999999952967 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.3157343079999464,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024850000000106176 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ac9f07a3c49632c691eb0702b05f76c175ec1348",
          "message": "Add comments",
          "timestamp": "2026-09-15T11:53:03+09:00",
          "tree_id": "f2dda05b51844bbe174d557040be6de96b5df4b9",
          "url": "https://github.com/komainu8/groonga/commit/ac9f07a3c49632c691eb0702b05f76c175ec1348"
        },
        "date": 1789441345391,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.39462517000001185,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019170000000000104 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29208641900001453,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016072000000000114 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016034750000017084,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036000000000002697 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015409288000000743,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00034200000000012 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5102055070000233,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006930000000011649 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5845524320000095,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006500000000032591 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4376550939999788,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002190000000037995 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24238107200000059,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0047930000000001305 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1392177839999249,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00452599999999978 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016837197000086235,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001437999999999967 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016602309999996123,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014669999999999683 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.511971041000038,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002368000000000592 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5304746000000478,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020569999999904276 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.057539222999992035,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006435999999999761 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06494172100002515,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006798999999999639 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.024852731000009953,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018279999999998298 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.031538229999966916,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021270000000001843 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5068928130000359,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002242999999999995 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5364207830000396,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023900000000073307 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "5adcc638fe9ab86c9fe61e0c51abec92e25f7144",
          "message": "Remove needless definition",
          "timestamp": "2026-09-15T12:49:12+09:00",
          "tree_id": "78ee9e5b78020bb258b5141f0ebd72447a2730ad",
          "url": "https://github.com/komainu8/groonga/commit/5adcc638fe9ab86c9fe61e0c51abec92e25f7144"
        },
        "date": 1789445314011,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3981629509999607,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01983700000000005 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.30231214699995235,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.019260000000000027 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015639187000033417,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003399999999999237 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015502041999980065,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004100000000001325 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5052988219999861,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006400000000015837 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.533042016999957,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005050000000039745 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3936560369999142,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00020900000000062535 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24333227100009935,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005591000000000124 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1409035409999433,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0048010000000000275 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.015913290000071356,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014869999999998496 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016896568000106527,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016570000000001306 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5064569380001558,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020449999999979096 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5283547060000728,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018300000000101568 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05954516500025875,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006005000000000024 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06182776999980888,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006104000000000026 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.022615820000055464,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019429999999997505 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025640726999881736,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018910000000005311 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5077254289998336,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019970000000037458 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5573559520000799,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002023999999991588 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "5cc224f93d3557b8022c895f0d23a1d56656b712",
          "message": "implement column partitioning",
          "timestamp": "2026-09-15T17:09:59+09:00",
          "tree_id": "2e3a6db13072bbfc99fdeef34c392849579b1c68",
          "url": "https://github.com/komainu8/groonga/commit/5cc224f93d3557b8022c895f0d23a1d56656b712"
        },
        "date": 1789460488963,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.32696824300001026,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007949999999999985 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2360064759997158,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006169000000000105 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.012450520999891523,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043799999999999395 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012469149999901674,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00031300000000011874 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.39197092599999905,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006329999999986624 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4861429790000784,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007170000000006338 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.8441026919999786,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000228999999998869 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.20311184899981072,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005409000000000053 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12242582599992602,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005166000000000309 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.013794563000033122,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015350000000000918 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01398519099996065,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001343999999999984 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4027940909999188,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024569999999984327 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4671267240000816,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024690000000044954 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04862095000021327,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006375000000000075 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05160261699995772,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0056399999999998535 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017306510000139497,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015550000000000425 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018664746999888848,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017320000000000807 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.4001413359999333,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002380999999990585 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.4757807359999333,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023549999999941673 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "55ca3ccafea2348c4cc4635cce312db88ad5f189",
          "message": "Fix style",
          "timestamp": "2026-09-15T17:19:06+09:00",
          "tree_id": "ef283bed81e2d162a788bc60117132fbc00b3836",
          "url": "https://github.com/komainu8/groonga/commit/55ca3ccafea2348c4cc4635cce312db88ad5f189"
        },
        "date": 1789460958045,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.27793391500006237,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010063999999999823 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.21584904399998095,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008031000000000121 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01122050999987323,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00029999999999996696 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012075661000039872,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002909999999998192 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.4040510789999985,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006889999999968865 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4150690359999203,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006980000000030295 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.8659415399999943,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00020000000000003348 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.1695151540001234,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004621000000000014 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.11673291800008201,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004063000000000053 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.014114532999940366,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012779999999999736 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.012954371999967407,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012099999999999889 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4061752969999475,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002428999999999404 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.417441947000043,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002540000000000764 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04490562699993461,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006146999999999861 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04925901599995086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005778999999999812 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017749132000062673,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014970000000002759 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.021631629000069097,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014319999999994337 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.40555136000006087,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024990000000007506 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.42246153900003947,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002420000000001865 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ea40d376454da4dcfafc68a71ee04b48d36f0d1e",
          "message": "Remove needless changes",
          "timestamp": "2026-09-15T17:59:42+09:00",
          "tree_id": "5335d610665afcc173b87584c29e0271621b3a10",
          "url": "https://github.com/komainu8/groonga/commit/ea40d376454da4dcfafc68a71ee04b48d36f0d1e"
        },
        "date": 1789463449408,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.20706618000002663,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00942700000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.15852999099985254,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0073660000000001224 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01005331699997214,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00024100000000004673 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012689939999916078,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00020699999999981844 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.31048753200002466,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006940000000020263 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.31915833499999735,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007919999999970173 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4937019030000442,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002480000000006366 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.1211803289997988,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004580999999999988 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.08169406500007881,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004434000000000229 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.010136482000007163,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009399999999999686 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.010378342999956658,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009280000000001648 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.308582213999955,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002773999999999388 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.30055542100012644,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002370000000000705 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.03410248100021818,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005407000000000231 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.03894626899989362,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005773999999999627 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.014329960999930336,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0010330000000000616 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.015991904000088653,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001288000000000053 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.28916297700016,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023279999999898937 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.30025877399987166,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002112999999992593 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c56fbef1dc6cb0b8bfb839cf60683a21fe7b3341",
          "message": "ja: add a member for column partitioning to the grn_ja struct\n\nThis commit only adds and initializes member variables.\nThe logic using these variables will be implemented in future commits.\n\nComments regarding the usage of each variable have been added inside the struct.",
          "timestamp": "2026-09-15T21:38:47+09:00",
          "tree_id": "3c260f821fa4e19388a5e19f2e86760852439f01",
          "url": "https://github.com/komainu8/groonga/commit/c56fbef1dc6cb0b8bfb839cf60683a21fe7b3341"
        },
        "date": 1789476896561,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.364883458999941,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009851999999999958 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2640705750001189,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007947000000000148 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.012973939999994855,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043299999999979466 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014447295000024951,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003289999999999127 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.4430135910000672,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007769999999972244 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.553780976999974,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007600000000023144 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6647882129999516,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00023199999999734544 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.208210162000114,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006862999999999966 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1207489150000356,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005095999999999698 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.014664980999896216,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016900000000000942 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016237992999890594,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014940000000001064 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4454059930000085,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027400000000008806 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5509001240001226,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002634000000004022 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.052555775000087124,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006974999999999329 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05670064499986438,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0064439999999995196 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.020251572000120177,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018310000000000687 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026202794000028007,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004294999999999938 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.44516514699989784,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002737000000005596 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5709331720000819,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002798999999995777 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "e2c713bfbaeaac3e12197804ee2ddd82a524bf36",
          "message": "Fix a typo in comment",
          "timestamp": "2026-09-16T09:14:55+09:00",
          "tree_id": "2ca9220d50a2ad87c56ffc908d2b6ca98efe9e29",
          "url": "https://github.com/komainu8/groonga/commit/e2c713bfbaeaac3e12197804ee2ddd82a524bf36"
        },
        "date": 1789518108989,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.30981592000000546,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007994000000000015 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.23836281900003087,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007283000000000123 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011542433999920831,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004169999999999868 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01285617500002445,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035699999999989906 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.39726523799981805,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007210000000016092 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4878007790000538,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006640000000019963 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5912270430000035,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00021700000000074438 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.1824917810001807,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004619000000000109 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10553236000032484,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004104000000000094 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.013220824999962133,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014050000000000173 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014559678999944481,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015830000000000843 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4028189299999667,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0022990000000024935 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.49250103800000034,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026129999999985887 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04637670699980845,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00568400000000005 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04980772800001887,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005813999999999889 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.012541033000047719,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017819999999993674 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.020985521000056906,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0032270000000001603 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.39603825299991513,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019840000000060365 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.4977165010000135,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024279999999860524 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "de6bb074c2ada6f2d11f2da6bf53f0d7018883df",
          "message": "Fix incorrect comment",
          "timestamp": "2026-09-16T09:16:51+09:00",
          "tree_id": "ad0b4bdc8f580953f0ff2cb4a8ad5c57c36a1fbd",
          "url": "https://github.com/komainu8/groonga/commit/de6bb074c2ada6f2d11f2da6bf53f0d7018883df"
        },
        "date": 1789518632330,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35663999199994123,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013392000000000195 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2616032430000246,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010827000000000059 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015905805000045348,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004760000000000597 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01617183599995542,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043800000000013273 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5127737869999578,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008680000000040045 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5238723870000399,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006850000000042655 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4489481879999744,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019399999999591966 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2248336500000505,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006973000000000118 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13280265100001998,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006244000000000055 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017387029000019538,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017199999999998328 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017270840999970005,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016230000000002631 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5195676790000334,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027290000000022574 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.528645719999929,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027419999999906963 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.057797640999979194,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006666999999999743 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06088089200000013,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007122000000000156 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.020238187000018115,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021230000000002913 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026091421999979048,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019569999999999865 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5148409560001141,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023400000000093346 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5235558150000088,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023529999999964968 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a8da2127f17a8fd9a922c39ccfd729babaf62033",
          "message": "Use more suitable variable name",
          "timestamp": "2026-09-16T10:54:10+09:00",
          "tree_id": "873da45b808dadd18c13e7e046cdd197932cfd48",
          "url": "https://github.com/komainu8/groonga/commit/a8da2127f17a8fd9a922c39ccfd729babaf62033"
        },
        "date": 1789524571887,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36904274600021836,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016411000000000175 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27622670899984314,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.014025999999999983 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.0159721189999118,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003750000000000142 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015415812000128426,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003389999999998672 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5144659160001765,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007980000000051557 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5244731279998405,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007589999999930153 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4481229990000202,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019199999999380823 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.223670360999904,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005768000000000065 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13013695499989808,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005260000000000084 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017267193999828123,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016670000000000018 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016907892999938667,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016620000000000523 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5210431170000902,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002835000000000365 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5414939710000226,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027979999999960814 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.059532007999905545,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006204999999999822 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06450284199979706,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007214999999999999 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02250973299976522,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020510000000003026 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.030009030000087478,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019439999999998347 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5236889950000432,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002834000000000947 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5367200030000276,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027280000000081683 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aef7d0b3a8e8ec115be6b2d55eae166773d1f006",
          "message": "Fix a typo in comment\n\nCo-authored-by: Abe Tomoaki <abe@enzou.tokyo>",
          "timestamp": "2026-09-16T11:15:22+09:00",
          "tree_id": "c34af2c5628a655bb6e8132d90195233940e53e6",
          "url": "https://github.com/komainu8/groonga/commit/aef7d0b3a8e8ec115be6b2d55eae166773d1f006"
        },
        "date": 1789525719036,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3920030710000333,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02200999999999992 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2888069570000198,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01727700000000018 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01634372199993095,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041000000000002146 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01556251300007716,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043099999999984817 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5217011459999981,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007250000000001422 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.52917620300002,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007180000000066855 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6405131509999933,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00022999999999989695 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22756414200000563,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007581000000000088 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13289850800003933,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006430999999999937 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017023451000000023,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001517999999999714 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01931726900005515,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018769999999999898 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5182034659999886,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00308500000000278 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.532337800000164,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030689999999991002 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06121420799996713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007035999999999945 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.061463489000004756,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007631000000000471 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.026041840000118555,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002845000000000375 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02165564900002437,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002528999999999809 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5181936810000707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027380000000004068 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.526774006000096,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002685999999984423 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "2a1ffea1911995af57e22f4a91f372c22ca92b23",
          "message": "Fix typos",
          "timestamp": "2026-09-16T11:19:52+09:00",
          "tree_id": "fcabb0226b478fa6890d5ea8fc317ac377123da3",
          "url": "https://github.com/komainu8/groonga/commit/2a1ffea1911995af57e22f4a91f372c22ca92b23"
        },
        "date": 1789525883212,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.392464222000001,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.021753000000000106 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27893169200001466,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01729000000000011 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015866667000011603,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004420000000001645 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015562782999950286,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040299999999982017 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5193518029999495,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007670000000032928 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5330759019998936,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008720000000081995 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4792408600000044,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002499999999991398 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22449478399994405,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005543999999999827 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13016041300005554,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004743999999999943 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01668071499994994,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013989999999999836 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016797912999891196,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013910000000001421 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5229713400000264,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027469999999986117 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5690253899999789,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027719999999987754 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05804980099998147,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006969000000000142 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06543146300015223,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007980000000000237 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.026719146999994337,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021370000000002776 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025106370000059997,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021989999999999232 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5203180639999232,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002939999999996279 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5279487420002624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002811000000010555 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "19aeccb7e97da19fcc576e56113d2a5e9bb0653f",
          "message": "ja: enable partition in get/set value",
          "timestamp": "2026-09-17T18:17:58+09:00",
          "tree_id": "e81880520db0c6d53122970f5450a6a34ceb236a",
          "url": "https://github.com/komainu8/groonga/commit/19aeccb7e97da19fcc576e56113d2a5e9bb0653f"
        },
        "date": 1789637461530,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3921513999999888,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018242999999999926 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2945016170000372,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016922000000000187 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015324678000183667,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038500000000005197 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01601624999989326,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000469000000000136 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5122074270000212,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008589999999982778 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5265884910002114,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006979999999998654 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3611998719999292,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00024399999999996647 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24268294499984222,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006456999999999963 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14022198399970875,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005836000000000008 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017296449000014036,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017969999999998543 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017054303000122673,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016220000000001233 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5175446500001044,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0031260000000069565 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5355407719999903,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003010999999993269 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05857080699991002,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006508999999999654 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06952381200028412,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007525999999999755 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.029724595999937264,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002268000000000381 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.032253523999997924,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002377999999999575 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5177199349999455,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030369999999980135 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5543757259998756,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002746000000009463 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "d9c282ed7a927bbd8bab7b2deb8bfba23765d2ac",
          "message": "implements using partition",
          "timestamp": "2026-09-18T12:23:14+09:00",
          "tree_id": "9623258488a48e8e53e638bee2d170f41d9ff669",
          "url": "https://github.com/komainu8/groonga/commit/d9c282ed7a927bbd8bab7b2deb8bfba23765d2ac"
        },
        "date": 1789702701700,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.371728002999987,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01613899999999993 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.3065749530001085,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01914900000000007 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015999858000043332,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043499999999987993 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016052888999922743,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004930000000002988 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5217855359999817,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009439999999976134 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.527427012999965,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008799999999989372 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4018898930000319,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00026600000000137625 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2306512920000614,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004932000000000061 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13704376899994486,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004816000000000112 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016288268999971933,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015610000000000068 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016882099000042672,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015640000000000653 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5155286540000361,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002440000000002329 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5248229179999839,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00222099999998826 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0575714819999007,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006090000000000179 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06141296100008731,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006156999999999968 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02621127399999068,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002074000000000048 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.027095355000028576,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018099999999999228 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.511385894,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002221000000004858 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5245420019999756,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002113999999992733 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "8840757f3886c4f903e12dbeab89ba2a0cf5b384",
          "message": "Fix memory leak",
          "timestamp": "2026-09-18T17:52:38+09:00",
          "tree_id": "4e92e4f240a3e34c3d9e8c0006c6611c614d6659",
          "url": "https://github.com/komainu8/groonga/commit/8840757f3886c4f903e12dbeab89ba2a0cf5b384"
        },
        "date": 1789722116681,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3983570429999759,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022233000000000086 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26664125600012767,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012257999999999991 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016153946000031283,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006389999999998341 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016383585999960815,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006409999999998917 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5232556000000272,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008609999999993345 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5427148609999222,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009579999999980715 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.9096901730000013,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002710000000000212 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23207853900004238,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008038000000000045 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13397864299997764,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008082999999999951 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017362163000029796,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020480000000000775 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017462410999883105,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018929999999999225 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5290323010000293,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0031330000000012737 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5617372259999343,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0032690000000005215 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06424400199989577,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009067000000000353 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06477079299997968,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008678000000000241 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.025064188999976977,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0032979999999997456 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03134836800006724,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003217000000000414 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5276373680000006,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0032790000000073594 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5440762930002165,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003165999999989011 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "81391b832adc94fda2cac65ad73d0a3d1d5474fc",
          "message": "Fix typos",
          "timestamp": "2026-09-18T17:54:38+09:00",
          "tree_id": "2a89052925e2497414ce007e308968b6ba74f5a6",
          "url": "https://github.com/komainu8/groonga/commit/81391b832adc94fda2cac65ad73d0a3d1d5474fc"
        },
        "date": 1789722531480,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.2703809070000318,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010078999999999838 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2140490330000091,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008853000000000139 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011509248000010075,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00028899999999990045 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.011866586999985884,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00027699999999999947 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.41141542199997616,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007029999999999537 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4423755330000745,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006659999999983901 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.1825801319999982,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019999999999747997 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.16254604500005598,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004535999999999915 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10286775300011186,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003984000000000071 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.013221155999929124,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0011910000000000531 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013385197999980392,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0011710000000000054 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4167149969999855,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002704000000000456 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.43583515499994974,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002526999999996893 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.043283092000024226,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006261999999999948 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04931395200003408,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00663400000000039 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018599267000013242,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016190000000001759 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.021288997999988624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001562999999999981 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.4170660570000564,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027519999999938705 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.43562156299992694,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027579999999752802 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "abd80d946ebdc105423470d46e73f41e87dc6630",
          "message": "Fix style",
          "timestamp": "2026-09-18T17:56:02+09:00",
          "tree_id": "8c7ff11f8b2aa6b172f439b12a068fed16c4c846",
          "url": "https://github.com/komainu8/groonga/commit/abd80d946ebdc105423470d46e73f41e87dc6630"
        },
        "date": 1789722873868,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35340112400004386,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013722999999999902 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2673438099999714,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010570999999999692 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014991751999986036,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036499999999997645 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015479895999988003,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046699999999991193 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5253956770000059,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008069999999936184 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5638859079999747,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009030000000060934 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.461977920000038,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002290000000003678 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.20604357100000925,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005953999999999932 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13065758200008304,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005218000000000056 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01598327199991445,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014890000000001846 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016973308000046927,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001580999999999888 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5253932719999739,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003039000000000902 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5472551790000466,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00310500000000824 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05397321499987129,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0069590000000003815 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05827880499998628,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007207999999999826 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.023130809999997837,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00178300000000009 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.0200566720001234,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017200000000000548 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5223046269999827,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029250000000097254 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.555635996000035,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002880999999992584 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "987849c48046ff88ec53878cef1c88768e0a919d",
          "message": "store: allow overriding the maximum column size via an environment variable\n\nThis change is for testing purposes only and must not be used in production.\n\nWe will handle multiple columns as single logical column by setting COLUMN_LARGE flag on a column.\nIf we test this feature with a naive approach would require loading over 256GiB of data.\nHowever, this method in unrealistic in terms of test runtime and CI storage capacity.\n\nTherefore, we can allow overriding the maximum column size via an environment variable, strictly for test execution.",
          "timestamp": "2026-09-25T17:03:22+09:00",
          "tree_id": "fe85cf32cf376208c1d4f6cadc167126a46eb8cf",
          "url": "https://github.com/komainu8/groonga/commit/987849c48046ff88ec53878cef1c88768e0a919d"
        },
        "date": 1790324053207,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.26572672000003195,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01033400000000019 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2131218810000064,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009864000000000234 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.012002299000073435,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035500000000010523 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.011875380999981644,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002729999999999677 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.41855001999999786,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007910000000030948 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.42946218599996655,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007049999999994006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5987412670000367,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002000000000045854 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.1603902269999935,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004804999999999893 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10099350600012258,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004100999999999924 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012772998000059488,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014339999999999214 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013082351999969433,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001243999999999884 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4187215560000368,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002542999999999601 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4321999300000243,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025060000000022287 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.044755062999684014,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005665000000000142 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04597618900015732,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006170000000000175 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.016018817000144736,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001458999999999988 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02173345500011692,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014379999999992732 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.4209347969999726,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025729999999994924 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.43730942199988476,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025919999999887144 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1eb7de74fb0da40799689ab5e638b575c8e58b36",
          "message": "Fix a typo\n\nCo-authored-by: Abe Tomoaki <abe@enzou.tokyo>",
          "timestamp": "2026-09-25T20:19:59+09:00",
          "tree_id": "487dda1d374cf66301f5eb608567deae40c52957",
          "url": "https://github.com/komainu8/groonga/commit/1eb7de74fb0da40799689ab5e638b575c8e58b36"
        },
        "date": 1790335853467,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.28069053300004043,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010764999999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.21035464499999534,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00887600000000012 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.012052982999989581,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00030600000000002847 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01176101000004337,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003300000000000525 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.4165518729999462,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007800000000022789 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4292424020000567,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006869999999959409 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.190705998999988,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019600000000297157 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.16091076599985854,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00576000000000014 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1017146219999745,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004653999999999728 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012470377999989068,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013029999999999986 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.015874383999971542,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013879999999999726 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.42107994099990265,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027089999999995173 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.43324440399999276,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026980000000004223 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.046354060999931335,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0063040000000004065 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05310070799987443,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007172000000000206 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.016843219999998382,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014889999999999348 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017297059999975772,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014999999999998903 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.42162220699998443,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00258599999999376 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.43901970600006734,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027029999999825804 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "48fcda6e3aeb6d8e03ed117dd3508e6c2d51f705",
          "message": "Prevent exceeding the maximum size",
          "timestamp": "2026-09-25T20:25:27+09:00",
          "tree_id": "11bc365bfcaad0b7fe71a205c38161ddbe9eeb08",
          "url": "https://github.com/komainu8/groonga/commit/48fcda6e3aeb6d8e03ed117dd3508e6c2d51f705"
        },
        "date": 1790336311057,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35208470299991745,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01340899999999988 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29087674000012953,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01655399999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015741222000002608,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044500000000005646 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015027069000041138,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003990000000000382 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.512322968000035,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007680000000043208 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5416970480000032,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007370000000084531 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4309014530000468,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00021300000000476493 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22645403199999237,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005188999999999652 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13345400000014251,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004752000000000062 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01661676899993836,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001615999999999923 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016821808999964105,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015049999999997288 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5181951889999254,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026700000000017265 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.527373812999997,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023580000000023027 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05923291900001004,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006001999999999633 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0607834980000348,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006236000000000408 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02410319899991009,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019949999999999413 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.028336259000013797,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017010000000002024 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5165602490000083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027490000000039982 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5339934539999831,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024299999999927158 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "881d77903e94122393973efebf551ef096156c1a",
          "message": "Chekking invalid values",
          "timestamp": "2026-09-25T21:24:43+09:00",
          "tree_id": "68e4f1f173fa6e0bfe2ecf2ba2aaf7021439f5fd",
          "url": "https://github.com/komainu8/groonga/commit/881d77903e94122393973efebf551ef096156c1a"
        },
        "date": 1790339900230,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.381706340999699,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020494000000000095 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2795511969998188,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015037999999999885 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01675819599984152,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005109999999998172 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01600716000018565,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00048399999999959586 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5259841859999597,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000992999999997357 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5567830580000646,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001067000000004037 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.9127822039999955,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00022400000000538656 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23119220600005974,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009060000000000012 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13940253099985966,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007980999999999822 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.018047069000090232,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002352999999999994 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01936952199980624,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002983999999999959 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5378901320000296,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0036109999999972553 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5492148190000989,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0033820000000075456 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06350656299991897,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00869999999999993 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06367635300011898,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009167999999999538 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02724941300004957,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003232000000000179 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02950260900001922,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0031600000000002737 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5252756060000365,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003232000000008617 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5426836530000401,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0038440000000083963 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a18130dadab98b8962bc963ae478b8d079a003ea",
          "message": "Chekking invalid values",
          "timestamp": "2026-09-29T15:37:18+09:00",
          "tree_id": "1d56c8d1700786936f43343d03a6eff6f1c11612",
          "url": "https://github.com/komainu8/groonga/commit/a18130dadab98b8962bc963ae478b8d079a003ea"
        },
        "date": 1790664408929,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.29235554100011996,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0066160000000000455 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.23397845300007702,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006595000000000226 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.010730167000019719,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003260000000000207 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.011886017000051652,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002860000000001195 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.39047193200008223,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004450000000009169 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5028234159999556,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00038400000000338164 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4930776040000069,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001890000000003833 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.18136632200014446,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004888999999999907 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10620184900005825,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004403999999999991 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012703951999924357,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001354999999999995 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013655911999990167,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012740000000000529 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.3922286659999372,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014910000000014634 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4862745109999196,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001618999999999482 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04439516900004037,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004550999999999986 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04829955599996083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005249999999999783 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.019344223999951282,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015280000000001681 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.020421365999823138,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014839999999996523 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.3991518390001829,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015429999999960198 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.4838093309999749,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014999999999929514 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "92664826664ddd9443c3c8add23798aaa6c65c0f",
          "message": "store: add helper functions for checking segments availability\n\nThis change is refactoring.\nThere is no change in behavior.\n\nThis change is preparation for implementing column partitioning.\n\nCurrently, grn_ja_is_full() is not used anywhere.\nHowever, I will use this function in column partitioning.",
          "timestamp": "2026-09-29T17:11:57+09:00",
          "tree_id": "6a3670b7325ec4c2f229380bac4cf72f68e2ddb1",
          "url": "https://github.com/komainu8/groonga/commit/92664826664ddd9443c3c8add23798aaa6c65c0f"
        },
        "date": 1790670385926,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3912139939998269,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.022378000000000203 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26165946200001144,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.012270999999999893 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015934126999923137,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00034399999999989994 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01531493799996042,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003379999999997274 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5460365879999927,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007190000000009966 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.6137254580002036,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008430000000037297 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6225935599999275,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00020299999999701113 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2235986339999272,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006254000000000065 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1299195049998616,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005281999999999981 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016791348000083417,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015220000000001344 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01697822600010568,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001537999999999845 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.544875176000005,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028170000000034 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.6096243439999398,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026319999999978583 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06067406999989089,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006721999999999839 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.058748143000116215,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006273000000000167 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02228968000019904,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002027000000000667 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03164934999995239,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002275000000000249 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5489588290000711,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0031910000000051064 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.6124961839999514,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002899000000030294 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "6686e9737832d5cd9375b4b7fd628b233c0151e1",
          "message": "Use more suitable function name",
          "timestamp": "2026-09-29T17:54:48+09:00",
          "tree_id": "8ead213bdd43cd13710cb0b0f72d86b766da7af3",
          "url": "https://github.com/komainu8/groonga/commit/6686e9737832d5cd9375b4b7fd628b233c0151e1"
        },
        "date": 1790672531371,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.2685509890000617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010093999999999964 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.21007067700008974,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008665999999999965 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011562636999997267,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003409999999999802 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012169046999986222,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035500000000010523 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.4204702889999794,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007739999999974434 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4331924880000315,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007880000000071163 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.430774078000013,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019399999999381023 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.15699913500003504,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004567000000000085 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10161095000000842,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004196999999999937 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012386122000009436,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012710000000000499 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013161093999940476,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012559999999999516 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4271160750000149,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002657000000001686 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4349050139999804,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025669999999998194 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04323457899999994,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005900999999999559 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.049443157999917275,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006350999999999912 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018722215999900982,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015759999999999108 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.021426534000113406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014010000000004297 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.4197554249998916,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025820000000109644 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.4385893719999103,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002593999999984886 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a7cc3b7d17d19d75427e6dc3c7ae2ab8a55ecdca",
          "message": "store: add a function for creating partition map\n\nCurrently, this function does not used anywhere.\nThis change is preparation for implementing column partitioning.\n\nThis is used to map which ID belongs to which partition.",
          "timestamp": "2026-09-29T18:34:41+09:00",
          "tree_id": "043981ae9f0018796509662218c5b7d1ff8d0e5a",
          "url": "https://github.com/komainu8/groonga/commit/a7cc3b7d17d19d75427e6dc3c7ae2ab8a55ecdca"
        },
        "date": 1790675884386,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3481716330003337,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009544999999999915 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2576634729998659,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00836100000000016 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015144500999895172,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00040899999999996495 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.013014086000112002,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003240000000000187 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5689377859999922,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007530000000004755 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5079161540000996,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000714999999991861 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.9515121760000511,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019500000000299833 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.20823571099981564,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008218000000000003 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12242762200014567,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008089000000000027 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017038485999933073,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017279999999999518 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014803284000208805,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015220000000001482 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5638089700003093,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025859999999973404 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5053188639999462,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002567999999997961 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06967602500003522,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007049999999999931 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06047880799997074,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007870999999999503 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.024491444000091178,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002283000000000132 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02265412699978242,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025989999999995045 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5688143569998374,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024779999999902658 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5092230010000094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002722000000024871 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "0447af7af4d67492ef30aa4a0bde44cc037f0877",
          "message": "store: add a function for initializing partition map\n\nCurrently, this function does not used anywhere.\nThis change is preparation for implementing column partitioning.",
          "timestamp": "2026-09-29T21:29:34+09:00",
          "tree_id": "14b28faf4d9948ec931985360ef735875d48dbb1",
          "url": "https://github.com/komainu8/groonga/commit/0447af7af4d67492ef30aa4a0bde44cc037f0877"
        },
        "date": 1790685483966,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3534678089999659,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009886000000000034 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2533212700000149,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007275000000000101 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.012896804999996903,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004339999999999483 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.013626077000026271,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043199999999998795 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.45454573600000003,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007489999999963914 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5501194099999793,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007670000000058463 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 2.007890159999988,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002339999999986242 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22360858299998654,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008677999999999783 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1309412529999463,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008141000000000231 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.014705038000045079,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018619999999999193 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.015904785000032007,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001807000000000003 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.46428812799985053,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002844000000002983 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.562075914999923,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028900000000007253 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05662956700007271,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00797199999999984 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05843764800005147,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008857000000000309 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.019158981999964908,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002340999999999635 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.019920671999955175,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0022319999999999285 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.4608965829999647,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030460000000019916 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5614960429999769,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002971000000010715 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f66ad18090d6393183a53fae29681f71f1d619e6",
          "message": "store: temporarily disable unused function\n\nTemporarily disable \"grn_ja_is_full()\" to suppress the unused-function\nerror in CI as below.\n\n```\n /home/runner/work/groonga/groonga/lib/store.c:2393:1: error: unused function 'grn_ja_is_full' [-Werror,-Wunused-function]\n 2393 | grn_ja_is_full(grn_ja *ja)\n      | ^~~~~~~~~~~~~~\n1 error generated.\n```\n\nThis function will be used for column partitioning.\nSo, this function will be enabled when the required implementation is\ncomplete.",
          "timestamp": "2026-09-30T10:52:13+09:00",
          "tree_id": "1bbf97b3c31e0cfb95fb1821272233b37bee662d",
          "url": "https://github.com/komainu8/groonga/commit/f66ad18090d6393183a53fae29681f71f1d619e6"
        },
        "date": 1790733992865,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.27842061800004103,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01144100000000016 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.20469762700008687,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008148000000000072 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.012166501999956836,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036000000000011023 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012173723000046266,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00037799999999998946 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.42186180999993894,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008269999999999111 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.42618151399983617,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007409999999993255 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.213624950000053,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019500000000549633 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.16146255999979076,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005551999999999752 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10260314699996798,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004480000000000067 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.013226220999968064,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012649999999999606 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013199640999914664,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001223999999999975 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.42486084400002255,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024239999999995376 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4303148890001012,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00247799999999454 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.044679117999748996,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005527999999999672 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04709741099998155,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005676999999999988 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.019075844999974834,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015799999999999426 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.017531794000092304,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001386999999999916 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.42131384200001776,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002328999999990311 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.43287013499991644,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026900000000011914 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "dc06425ae6049442cb0fb5b247f413a691b7a7c1",
          "message": "Update error message to easy to debug",
          "timestamp": "2026-09-30T16:36:03+09:00",
          "tree_id": "7c4089342c59c60748cd341f8bfab88e090daca9",
          "url": "https://github.com/komainu8/groonga/commit/dc06425ae6049442cb0fb5b247f413a691b7a7c1"
        },
        "date": 1790755434705,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.21488511500007235,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009287000000000115 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.15684775900001569,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007802999999999935 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.009256408000055671,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00022699999999997722 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.009269961999962106,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003060000000001395 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.288744314999974,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00046099999999876795 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.3065393489999906,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004549999999960419 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 0.9264173059999621,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019800000000147477 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.11693137600002501,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0040419999999999345 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.07384180000002516,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0034759999999999652 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.009299413999940498,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009680000000000383 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.009443750999992062,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009110000000000229 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.2880509849999271,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001801999999998749 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.31882233300001417,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020729999999993254 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.03518634300007761,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0055889999999999135 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.041575456999908056,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005461000000000507 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01301230100000339,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001360000000000472 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.016794382000114183,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001249999999999779 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.2937195000000088,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024019999999928543 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.3171175070000345,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001757000000007669 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "a893f6ed05f969769e16347b3634892256cd0758",
          "message": "Add a comment",
          "timestamp": "2026-09-30T17:06:16+09:00",
          "tree_id": "e116994e173b8b24f445dc2386776cbd570faa71",
          "url": "https://github.com/komainu8/groonga/commit/a893f6ed05f969769e16347b3634892256cd0758"
        },
        "date": 1790756414538,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.34463181299997814,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013714999999999977 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2635539160000917,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010553999999999869 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015161282999883952,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00035900000000022025 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015196645999935754,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004500000000000892 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5368554639999275,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008720000000009276 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5447274559999187,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007699999999941087 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5799856380000392,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002100000000031521 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2135480650001682,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008185999999999832 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13060716300003605,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005803999999999948 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01597926900001312,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015510000000000523 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016901850999943235,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001579000000000108 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5407843549999143,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029649999999982746 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5510427010001422,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029539999999910194 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05777308999995512,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007405999999999788 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06238584700008687,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00855399999999984 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.024291997999966952,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002150999999999431 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024230475000081242,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001928000000000124 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.540923439999915,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002919000000003502 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5503427069999134,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002916999999997616 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "ea99d6c75878a12282b88b576f69cb5769311fc7",
          "message": "store: add a function for creating new partition",
          "timestamp": "2026-09-30T17:11:43+09:00",
          "tree_id": "3e8f9775132f5196cdca39275599b62c6f84fe82",
          "url": "https://github.com/komainu8/groonga/commit/ea99d6c75878a12282b88b576f69cb5769311fc7"
        },
        "date": 1790757911348,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3801588679999668,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01996800000000004 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2923732570000084,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018439000000000233 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015871299999957955,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00034799999999995945 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015089219000060439,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003490000000002935 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.558092659999943,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000669000000000447 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.6139792320001334,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008459999999890777 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.539880433999997,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019599999999997397 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.22335399699977643,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0061269999999999936 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1328227300001572,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005228999999999984 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017335668999976406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016840000000002409 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01673112800006038,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014669999999998573 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5543469409999489,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028190000000004045 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.6242870710000261,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002897000000006089 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06316817300000821,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007037000000000029 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06526527799985615,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008247000000000337 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.026216694999902757,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024460000000005033 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.024144061999891164,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002326999999999302 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5501264380001203,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003002000000011551 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.616077356999881,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002524999999988342 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "884add1154ba2495cd93403c6fa6f196114cd3cc",
          "message": "Fix a typo",
          "timestamp": "2026-10-05T14:03:03+09:00",
          "tree_id": "a8488c6fdf3c81d1c9a42a1377ef45015c2e2e90",
          "url": "https://github.com/komainu8/groonga/commit/884add1154ba2495cd93403c6fa6f196114cd3cc"
        },
        "date": 1791177422594,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.38384091099999296,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01499900000000004 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.3086907440001596,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018301000000000234 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015897608000045693,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004529999999999812 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015970934999927522,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004620000000001845 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5317516900000783,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007840000000065572 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5474487799998542,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008190000000024289 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5175137979999818,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019100000000343842 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24622521800017694,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00613599999999985 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1365276559999984,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0056659999999999905 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016734019000068656,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015039999999998943 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017011819999879663,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015290000000005022 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5370801920000758,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027370000000006 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5603177470001128,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002924999999996847 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06160459599993828,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0070929999999999604 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06309865999980957,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007165999999999756 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02450159300008181,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002154999999999685 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02669387500020548,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025370000000002335 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5387055449999707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027760000000016105 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5553595860000087,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027690000000056836 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "412471eb88c3983285d8868b132269154169d8b0",
          "message": "Use grn_snprintf() instead of snprintf()",
          "timestamp": "2026-10-06T11:42:55+09:00",
          "tree_id": "e1786c7d1041a2d54718f715403508e0e9ce6ade",
          "url": "https://github.com/komainu8/groonga/commit/412471eb88c3983285d8868b132269154169d8b0"
        },
        "date": 1791255227382,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.386845878000031,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016024999999999984 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.27236011199994437,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011414000000000202 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016232561000038004,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004319999999998214 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015690077999977348,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036999999999998145 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.534967574999996,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008360000000051104 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5888359999999011,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009009999999989304 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5004288349999797,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019300000000094242 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2514949640002442,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007382999999999973 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13995630900001288,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00555599999999995 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017661016999909407,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015599999999998948 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.017867585999852054,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014880000000000726 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5356307860000697,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026550000000016283 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5488882790000389,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026370000000000005 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0626010479999195,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006502999999999634 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06779727499986166,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007016000000000383 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02559426799996345,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020059999999998135 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.027174042999945414,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001850000000000851 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.541711406000104,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003240999999995442 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5494114130000298,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003262000000018639 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "05334c8b294e3a4f882935e8c8263a5fc3715098",
          "message": "Add missing return values",
          "timestamp": "2026-10-06T11:48:08+09:00",
          "tree_id": "4f9f772b64519f56247942d7282a06bc9b738276",
          "url": "https://github.com/komainu8/groonga/commit/05334c8b294e3a4f882935e8c8263a5fc3715098"
        },
        "date": 1791255370844,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4002128570000423,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.018828000000000206 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2708633320000331,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011059999999999931 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01521607999995922,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003790000000000737 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015704150000033223,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003349999999999742 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5368418790000078,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009479999999975064 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5492276780000225,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008419999999915717 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4581636440000239,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019600000000047357 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24625902099995756,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005559000000000008 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13679851099999496,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005255999999999969 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016336607000027925,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016890000000000793 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01720670800006019,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015680000000001248 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5366333219999433,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029140000000008603 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5597562970000922,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029570000000047614 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06382750500000611,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007338999999999318 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.0629627120001146,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008469000000000448 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02580138100000795,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019249999999998435 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.025572393000004467,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019650000000003 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.547815565999997,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003145999999996374 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5459025689998498,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002972999999992898 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "1bba9f1851eb5d8b4a21f6659124fe78d2ff33d7",
          "message": "Add a comment",
          "timestamp": "2026-10-06T12:06:23+09:00",
          "tree_id": "ee819f2eef43375c053f817924bab8a9cbf1f6fe",
          "url": "https://github.com/komainu8/groonga/commit/1bba9f1851eb5d8b4a21f6659124fe78d2ff33d7"
        },
        "date": 1791256791890,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.2858131430000981,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011005000000000112 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.20472405100014157,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007929999999999715 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011718033999954969,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00031600000000017725 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012060200000007626,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003009999999999402 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.4441174029999502,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007310000000000372 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4485341769999991,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007710000000002992 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3440077220000148,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019399999999841766 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.166009822000035,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004776000000000072 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10440879600002972,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004531999999999994 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012336194999932104,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012629999999999586 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013036658999908468,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012359999999999594 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4274366409999857,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025250000000015538 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.45003351199989083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026250000000006546 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04761079299987614,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006083000000000227 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.047306482999943,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007150000000000392 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018767893999893204,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001431999999999961 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01733876399998735,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014250000000000096 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.429980162999982,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025979999999903303 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.44786723199979406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002564999999999984 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "82dc85e3711f18d635186ad23d73832b799d8e2e",
          "message": "Add a comment",
          "timestamp": "2026-10-06T15:44:18+09:00",
          "tree_id": "5aab01be2ba5967842bdd2db29f7b0f0a7780aeb",
          "url": "https://github.com/komainu8/groonga/commit/82dc85e3711f18d635186ad23d73832b799d8e2e"
        },
        "date": 1791269818856,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.36914340499998843,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01679599999999981 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28972730100002764,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01668800000000009 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01618068300001596,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003429999999998712 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015369469000006575,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003339999999999177 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5918171299999813,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006330000000014935 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5804859930000248,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008689999999873521 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.46097794100001,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019400000000296957 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.225644832999933,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0055139999999998385 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13647378100006335,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006217000000000181 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01693942600002174,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017650000000000166 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01691063400016901,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016480000000002326 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5654752689999896,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025539999999963925 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5887451359999432,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002979999999997207 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06487581900000805,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007588000000000525 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06643936700027098,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008234000000000019 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02475439499994536,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029700000000000004 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02435485700004847,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00245899999999985 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5753667559998803,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002762000000009257 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5831081919999406,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029449999999909826 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "2ab19b13534ef96ec9d3e7b9868781e0e8d72d14",
          "message": "Add a function for getting ja",
          "timestamp": "2026-10-06T18:10:10+09:00",
          "tree_id": "324c4d22230ed7e282eb46b7f1962e0e4d19cae3",
          "url": "https://github.com/komainu8/groonga/commit/2ab19b13534ef96ec9d3e7b9868781e0e8d72d14"
        },
        "date": 1791278354897,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3251140780000128,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.013922000000000018 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.23788303499986796,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00965300000000019 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015981159000034495,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004400000000001625 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.012976008000009642,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00031299999999986894 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.4344404429999713,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007539999999983671 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.45548680400008834,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008030000000118775 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 2.287731481000037,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00027799999999950087 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.1729345790000707,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007418000000000036 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.119443289000003,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00682400000000008 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.013502295000023423,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015469999999999096 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013306460999956471,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013089999999999213 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.43173789499991244,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028120000000032563 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.45516432400000895,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028430000000037037 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04531976599992049,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0069259999999999045 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05107285199994749,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007310000000000316 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017659495000032166,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001865000000000172 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.019277326999883826,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023039999999995286 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.43031643700021505,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002948999999984603 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.46161941200011825,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027899999999903002 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "38d0eae8f6fd9859a40da40e172ea40539967977",
          "message": "Add test for creating partition map",
          "timestamp": "2026-10-09T18:28:07+09:00",
          "tree_id": "f50dff2ede1965f9cc446c4f0cf9ba798f70c320",
          "url": "https://github.com/komainu8/groonga/commit/38d0eae8f6fd9859a40da40e172ea40539967977"
        },
        "date": 1791538845143,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4074238849998437,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.021528999999999715 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2982146819999798,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.017060000000000047 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01599768899995979,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004429999999999712 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016484115000025668,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004939999999999944 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5444866180000645,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008240000000004633 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5470222429999012,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008899999999911756 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5770866630000455,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019199999999386375 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24044963800020014,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005580000000000099 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13993018300016047,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005360000000000087 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01741016200003287,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018160000000001508 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01741999900002611,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017149999999999388 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5439998080001942,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003232999999999542 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5540157900001077,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030399999999949356 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06805162500006645,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007169999999999815 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.062005163000208086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007922999999999791 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.025741331000062928,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026209999999997624 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.029699534999963362,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001813999999999899 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5379187680000541,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030210000000063797 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.553313481000032,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002775000000000194 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "3e24974f20079eff849d52e2f7bc727d1c899041",
          "message": "Add a error handling",
          "timestamp": "2026-10-15T17:37:35+09:00",
          "tree_id": "b8f1d696e37329d20f6b93b2271c0e626b0b03ae",
          "url": "https://github.com/komainu8/groonga/commit/3e24974f20079eff849d52e2f7bc727d1c899041"
        },
        "date": 1792054248241,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4086493030000611,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02069999999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.28379331500013905,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01400099999999993 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015277189000016733,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004250000000000087 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.015698068000119747,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003290000000001625 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5273012870000002,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007050000000000389 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5552447399998073,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008490000000023201 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.7796772460000057,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001610000000010492 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2500954189999902,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007592999999999989 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.1406710550002117,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0073040000000000604 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017274575000328696,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019920000000000493 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01922118100003445,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025479999999999114 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.549827205000156,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028509999999940527 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5666906840001502,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003133999999993309 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.058402680000199325,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006928000000000156 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06476628299992626,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008227000000000262 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02566279300003771,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002400999999999792 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.03251740899986544,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002715999999999552 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5358420110003408,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00297200000000436 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5515294030001314,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027330000000189703 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "35b450b36ff97ced4b6690a78b224a1059d56556",
          "message": "Add logs for createing partition map",
          "timestamp": "2026-10-15T17:41:35+09:00",
          "tree_id": "86fe2f7447262d96af5bd1148a61db883b94d1eb",
          "url": "https://github.com/komainu8/groonga/commit/35b450b36ff97ced4b6690a78b224a1059d56556"
        },
        "date": 1792054765953,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.41329287200002796,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.02154599999999987 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.29642076000004636,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.016826999999999676 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.016039645999995855,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043000000000004146 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016132520000013528,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044499999999980666 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5310906060000207,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007980000000001042 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5548428399999352,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0006959999999932021 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5707817020000334,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017100000000003224 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2559805220000726,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006494000000000166 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13949200800004746,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005587999999999968 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01643860099994754,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001633000000000051 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.0180904189999751,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015800000000000813 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5331864769999584,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024990000000034707 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5567242030000443,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029999999999953397 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05673065399992083,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006542000000000617 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06537155600000233,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007167000000000423 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02251230600006693,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018490000000001283 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02630662699993991,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019270000000004006 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5323720049999565,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002654000000000045 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5446175300000391,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029760000000041975 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f9021446dc067ac28bd312a5be4f8c6406082b28",
          "message": "Update expected value",
          "timestamp": "2026-10-15T18:34:51+09:00",
          "tree_id": "6f2c4eccd172059a7c48c584941425a7e644c6ec",
          "url": "https://github.com/komainu8/groonga/commit/f9021446dc067ac28bd312a5be4f8c6406082b28"
        },
        "date": 1792058062906,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.4092891559999998,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.020888999999999894 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2913369680000244,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.015795000000000017 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015352128999978731,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004019999999999857 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.016001555000002554,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00042600000000003746 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.537105275999977,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00065600000000135 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5702217459999019,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00043300000000812133 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3763497599999823,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00014799999999451363 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24564700799999173,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005292000000000088 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13654267500010064,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0046600000000001085 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017714135999881364,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016009999999998525 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.0173264879999806,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016470000000000096 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.529070938000018,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021800000000016806 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5456248529999925,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001882999999999413 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.0556362230000218,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005899999999999989 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.06243504799999755,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005911999999999196 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.023400468999966506,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001905999999999991 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02980966599994872,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018990000000004281 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5290017559999001,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002236000000007843 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5402795019999758,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017490000000095485 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "30e5a1690c9f584caa4e201b359cba39bf564fc9",
          "message": "store: reserve space for garbage information in advance.\n\nThis is needed to calculate the amount of data that can be stored in\nthe current partition.\n\nSee the comments in the code for details.",
          "timestamp": "2026-11-06T18:00:58+09:00",
          "tree_id": "4275e4b047c8e0cdbb4cd9e7cda9d2473d0d1ee2",
          "url": "https://github.com/komainu8/groonga/commit/30e5a1690c9f584caa4e201b359cba39bf564fc9"
        },
        "date": 1793956537827,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.20771219800025165,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007786000000000015 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.15359106900001507,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006390999999999952 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.008576848999950926,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002590000000000092 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.009013489999972535,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00018700000000004824 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.333260542000005,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007310000000029238 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.31732632899985447,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007269999999997001 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.2035512319999953,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00016199999999927384 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.12022286899997425,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005464000000000094 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.0776398459999541,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004917999999999978 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01136457100011512,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0011870000000000491 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.011292633000039132,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0010100000000000664 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.3111084139999889,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002779999999998728 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.32002583100012316,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00274799999999753 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.03868262800000366,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006700000000000192 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04144475199996123,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0072099999999999526 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.014542963000110376,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015810000000002211 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01598996199999192,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0022010000000000085 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.32843239500004984,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0031079999999970576 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.3375570630000766,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002963999999997413 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "bd1ee3e4bdb014603a89836c9f7200f807a64c11",
          "message": "Fix style",
          "timestamp": "2026-11-06T18:07:56+09:00",
          "tree_id": "5df7f3d5330998dc86159ea567863906857c2202",
          "url": "https://github.com/komainu8/groonga/commit/bd1ee3e4bdb014603a89836c9f7200f807a64c11"
        },
        "date": 1793957706328,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3559410980001303,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009300000000000266 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2524508370001399,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007524999999999948 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01570104799998262,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004169999999998897 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.0069416389999901185,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003210000000001545 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5466093790000173,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000793000000001598 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5659772609999436,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008019999999944738 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.974410320000004,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017899999999365646 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23081147700003157,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007550000000000112 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.13310671099992533,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007169000000000023 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01701295699996308,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016790000000000693 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.018288036999933865,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018429999999999835 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.548197352000102,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002736000000001404 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5566357080001012,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0029520000000005098 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.060732193999967876,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0065560000000000895 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05757426999997506,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007252999999999926 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.024127529000054437,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019140000000001933 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.0254307939999876,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018130000000000368 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.548197792999872,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030619999999940695 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.547563781000008,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023879999999902868 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f41caf15f4231223b96d0e771e698750c7b500d1",
          "message": "Fix style",
          "timestamp": "2026-11-16T15:56:03+09:00",
          "tree_id": "45b9056b62ca204fef3456763963128204d0d67e",
          "url": "https://github.com/komainu8/groonga/commit/f41caf15f4231223b96d0e771e698750c7b500d1"
        },
        "date": 1794813267443,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3532492970001613,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008671000000000026 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.266813857999864,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010574000000000083 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015364653000006001,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005459999999999354 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014551743999845712,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005099999999997745 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5246072859998776,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008120000000026439 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5402452609999955,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009909999999995756 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.6016745749999473,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00019900000000000473 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24264251999989028,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006164999999999796 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12630448299978525,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0053069999999997425 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01620387200011919,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015390000000001791 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016651158000058786,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00226600000000024 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5224441729999398,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00279199999999874 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5455473580001353,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027229999999964227 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06912991900003362,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007317000000000115 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05674273499971605,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008318000000000297 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.024019716000111657,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00231800000000032 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02685547500004759,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021510000000002083 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5214022689999638,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024990000000015833 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5905138260000058,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002660999999992475 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "705d1349c596ee8d612d2b1abd025779021a7698",
          "message": "Use more suitable function name",
          "timestamp": "2026-11-16T16:33:00+09:00",
          "tree_id": "f57905adf08de92bcb6edd53465d7d23a45197ec",
          "url": "https://github.com/komainu8/groonga/commit/705d1349c596ee8d612d2b1abd025779021a7698"
        },
        "date": 1794814776330,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.23776457300010634,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006357000000000071 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.16222448500013797,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011458000000000072 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.009246335999932853,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00025799999999998047 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.009048682000013741,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000196000000000085 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.35552159899998514,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007250000000009194 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4124540479999723,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000734999999996766 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4263712579999606,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00017300000000169957 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.16162194299994326,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007179999999999985 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.09018995099995664,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0051999999999999755 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.011026882000010119,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012160000000000226 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.011274287999981425,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018500000000001016 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.36237353500001745,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002313999999997679 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4118786569999884,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026509999999975165 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04254878199992618,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0060430000000000275 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04160983999997825,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0058919999999999945 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.01397719499999539,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017239999999998645 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.016540031000090494,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012620000000000964 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.35630218000000013,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002364000000000921 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.4100927309999065,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00233200000000483 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f2ef40cb1db9dbb6d0a070589070061af13246c7",
          "message": "Fix incorrect free space check",
          "timestamp": "2026-11-16T18:03:25+09:00",
          "tree_id": "9e878922ca1395df4c52e138a2a89c8666d8a3b5",
          "url": "https://github.com/komainu8/groonga/commit/f2ef40cb1db9dbb6d0a070589070061af13246c7"
        },
        "date": 1794820748877,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.26913083300019025,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007627999999999982 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.20952352999995583,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0077549999999999425 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011338777999867489,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003589999999998733 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.010793093000074805,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00036599999999985255 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.4286890019998282,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009280000000002342 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4440553719999798,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009000000000072839 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5146346469999799,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018399999999524352 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.18221607400016637,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005542000000000075 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.11064097599967226,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0048689999999999845 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.012459673999956067,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001226999999999978 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.013326442999982646,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025479999999996894 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4236338110000588,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026469999999978733 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.44483024099974955,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002685999999994415 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04487174199994115,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0058550000000002905 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.041661729000111336,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0055219999999996106 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.017964899000162404,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013369999999996995 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.020164685999930043,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016309999999996883 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.42300827399992613,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0023640000000086925 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.4500216700000692,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025410000000291033 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "c2c332fc3cd4ac6a54a84b50b6f0a2a6e37c5baf",
          "message": "Use more suitable argument",
          "timestamp": "2026-11-17T17:47:26+09:00",
          "tree_id": "ef3b6a0b45bfffa041043e427b29d4992560cccf",
          "url": "https://github.com/komainu8/groonga/commit/c2c332fc3cd4ac6a54a84b50b6f0a2a6e37c5baf"
        },
        "date": 1794905911506,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.23895739399995364,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01237300000000003 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.1642511839997951,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010770000000000002 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.009825194999848463,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00031900000000006923 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.009559865000028367,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007740000000001634 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.35940450799989776,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008100000000014207 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4142978840001206,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008189999999999031 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.356396827000026,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00022400000000083464 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.16064123099988592,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007146999999999945 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.0882981759998529,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005533000000000045 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.010870430000068154,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012739999999999974 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.010061015000019324,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0010910000000001752 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.3601903210000046,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027799999999994496 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4151509339999393,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026100000000025547 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04429468800003633,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006612000000000423 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04523809699969661,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006559999999999698 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.013488294000126189,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0016000000000001707 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01793169100005798,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019550000000002343 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.3669480810000323,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026289999999998814 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.41773056900001393,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0026529999999905796 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "d0f61595fbd9b04472e98a3ebc141bb69444b356",
          "message": "Use more suitable name",
          "timestamp": "2026-11-30T18:08:24+09:00",
          "tree_id": "1042c7c16f19fd400a4bd46f1034b3b07ac3b1d5",
          "url": "https://github.com/komainu8/groonga/commit/d0f61595fbd9b04472e98a3ebc141bb69444b356"
        },
        "date": 1796030340590,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.23681487900000775,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006095999999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.16273513800001638,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008750000000000119 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.009187442000040846,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003139999999998769 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.00891597599996885,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002309999999999257 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.3571860509999851,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008590000000001652 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.40779633300007845,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0007749999999973056 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.3293861000000788,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018099999999920957 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.15814209600011964,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005867999999999769 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.0873701399998481,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004730000000000109 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.0107596839998223,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001265999999999906 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.011119599000153357,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020199999999999108 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.35869092400002955,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028059999999983654 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4107615249999981,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002797999999998857 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.042857321999917986,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006334999999999612 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04634436200001346,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008250000000000333 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.014555483000094682,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017960000000001586 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018771433999972942,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014670000000000516 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.35818154600008256,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027789999999958126 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.4309211430002051,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028160000000099217 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "7442055083ae85d583e601cde446f9407e101746",
          "message": "store: add comments to explain how JA update and deletes values\n\nThis change only adds comments.\nThere was no explanation of how JA replaces and deletes values, so we added it.\nThe following changes will be based on the explanation added in this change.",
          "timestamp": "2026-12-02T17:39:06+09:00",
          "tree_id": "67cb08727778fe7fe27b0160c7c6c746803e2c92",
          "url": "https://github.com/komainu8/groonga/commit/7442055083ae85d583e601cde446f9407e101746"
        },
        "date": 1796202126234,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.35852449400010755,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.01249500000000002 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26629860000002736,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010071000000000108 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.01420886999983395,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003959999999999797 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014242709999962244,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000512000000000068 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5669802919999256,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0011390000000002787 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5847488800001202,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012099999999999334 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.925162789000069,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0002369999999943806 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.23117990599996574,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009117000000000014 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.14766508200011685,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00953900000000002 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.017524720999972487,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0024860000000001825 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.026797553000051266,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0038540000000002184 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5457970539998769,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030950000000057876 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.567780690999939,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003350999999999882 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.05873629300015182,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007658000000000692 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05816660600009982,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008529000000000342 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.027009278999912567,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002609000000000583 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.0318466169999283,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030260000000003062 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.573499581999954,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003649999999993714 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5691459710000117,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0031970000000195453 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "f6d6b025a533f5f0d0fa2d48c32a328bc6ab42bd",
          "message": "Use more suitable name",
          "timestamp": "2026-12-03T12:13:57+09:00",
          "tree_id": "019ac5235f491f22685af27225cdcc80b30dfa97",
          "url": "https://github.com/komainu8/groonga/commit/f6d6b025a533f5f0d0fa2d48c32a328bc6ab42bd"
        },
        "date": 1796269046918,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3775325859999157,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.011388999999999885 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2572866890000114,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.009161000000000086 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.014659646000040993,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004030000000000977 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014404242000182421,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003580000000003025 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5238289810002925,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008419999999975669 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5460136900001089,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009519999999960116 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5304090890000452,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.0001850000000023777 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.2417876009998281,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008862000000000106 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12803091800014954,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006479000000000054 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.016048490999992282,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015099999999998032 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.016219067999941217,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015780000000001904 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5304607100000567,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025759999999984684 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5434999650000236,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027200000000024427 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06242673400015519,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006520000000000178 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.060162753999975394,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007195000000000257 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.028756653999948867,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0021420000000005324 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.026480180000248765,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020870000000003386 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.6283656319999409,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025199999999953593 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5506481219998705,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002466000000003854 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "94292978b4101f528233951745ebdeaf05ae0666",
          "message": "store: guard against invalid GINFO segment capacities\n\nThe GRN_JA_N_GARBAGES_IN_A_SEGMENT environment variable can be set\nto an invalid value.\nIf the value is zero or exceeds the number of entries that fit in one\nsegment, use the default capacity to prevent unexpected behavior such\nas division by zero.",
          "timestamp": "2026-12-03T16:50:38+09:00",
          "tree_id": "2f162202a7f564c8992ea42f16466264ce67e77c",
          "url": "https://github.com/komainu8/groonga/commit/94292978b4101f528233951745ebdeaf05ae0666"
        },
        "date": 1796284992264,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.26922616099989227,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008142999999999817 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.2060642019999932,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00728299999999997 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011392358000080094,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003280000000001476 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.010739483999998356,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00030700000000011274 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.42075322500011225,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000735000000001762 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.43945554400011133,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009030000000009308 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.2636340059999611,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018599999999979744 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.18085579600005985,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004780000000000159 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.10930353500020829,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.004458999999999866 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01245606999998472,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001303000000000068 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.012878321000016513,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002243999999999996 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4262890799999468,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002688999999997943 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.44269448899990493,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002521999999996416 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.047852738999949906,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006176000000000154 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04365206900013163,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006208999999999812 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0203959999998915,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014369999999996885 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.018115689999831375,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015230000000001631 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.4232692909999969,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002529999999996757 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.44472364900002503,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025239999999993046 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "b6d06afcdfa96b64678bd809b7b30f4a55bbc0c1",
          "message": "store: preserve the old value when set_value() fails\n\nCheck the return value of set_value() in grn_ja_put_raw() and return\nthe error to the caller immediately. A future change will use this\nerror path when there are too few free segments to store the new value.\n\nWhen set_value() fails, the record's EINFO entry still refers to the\nold value. grn_ja_replace() assumes the new value is ready. It updates\nthe EINFO entry and then frees the space used by the old value.\n\nAfter a failed set_value(), the new EINFO may not refer to a valid\nvalue. Continuing to grn_ja_replace() could make the old value\nunreadable and leave the record without a valid new value, even though\nthe update reports an error. Returning early preserves the EINFO entry\nso the caller can still read the old value using the same record ID.",
          "timestamp": "2026-12-03T17:50:54+09:00",
          "tree_id": "169e840cc30df9274ff9ddf336aaed4eaa123cdc",
          "url": "https://github.com/komainu8/groonga/commit/b6d06afcdfa96b64678bd809b7b30f4a55bbc0c1"
        },
        "date": 1796290259095,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.26373382399992806,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.008776000000000006 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.18945072000008167,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00692300000000004 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.012188145999971312,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00041399999999970627 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.01187645499987866,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00044500000000001483 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.43073067900013484,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008399999999971208 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4486957659999007,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009269999999997891 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.4739854099999548,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00021399999999971442 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.17219399300006444,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007583000000000076 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.09762301999990086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007342000000000029 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.013593662000062068,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0019590000000000857 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.014375111000049401,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028910000000002684 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.4256342890000724,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027760000000015828 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.45080463199985843,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0025989999999986857 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.047604925999849,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006982999999999878 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.04622479299996485,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007193000000000421 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.018904317000078663,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.001971000000000389 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.02453727300007813,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0022529999999996164 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.42403230400009306,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027430000000039367 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.45333851599991704,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002718999999991145 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "187e601bc717f3e2ec2ea227c3ca0d9b09febd3c",
          "message": "ja: add a function for the EINFO space check before index updates\n\nIf the hooks update an index and EINFO allocation then fails, a search\nmay find the record by a value the column never stored.\n\nLeave the free-space check and allocation for a follow-up change. Both\nwill run under the same JA lock before the hooks update indexes.\n\nLimit the check to write that need a new EINFO segment.",
          "timestamp": "2026-12-04T11:22:15+09:00",
          "tree_id": "93fe81550bdbbe63b59527333a6c79ae202a96b5",
          "url": "https://github.com/komainu8/groonga/commit/187e601bc717f3e2ec2ea227c3ca0d9b09febd3c"
        },
        "date": 1796353088683,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.19080499999984113,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006818000000000074 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.14099154400025782,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005667000000000061 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.008247404999906394,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002500000000001945 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.008226836000062576,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00016199999999999548 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.29148269499989965,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00059899999999935 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.30314792099989063,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0004919999999999369 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 0.8121981079999614,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00018399999999879624 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.12253220700029033,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.003501999999999922 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.07343727299974034,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002926999999999999 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.009345511000105944,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008839999999999959 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.010082497999974294,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015329999999998956 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.2899163049997924,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0014529999999992882 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.3194999140001755,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015420000000022638 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.03511565200028599,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.005146999999999902 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.03578254499984723,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00507999999999989 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.0139022030000433,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0011809999999997656 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.01570745200001511,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0012220000000003062 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.2951751510000804,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018570000000022735 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.32243698200011295,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002580999999998168 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "16f3f3d3d381eb021c7e466b3bf0ab298910c5ad",
          "message": "store: implements for checkking space for a new EINFO segment",
          "timestamp": "2026-12-04T12:44:58+09:00",
          "tree_id": "f02ca07989ea12b1621b9252b730aad3ac6e5f8d",
          "url": "https://github.com/komainu8/groonga/commit/16f3f3d3d381eb021c7e466b3bf0ab298910c5ad"
        },
        "date": 1796357123153,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.3677693239999371,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010314000000000129 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.26386425299961047,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.010320999999999941 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.015123506000009002,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.000460000000000349 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.014333131999933357,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0005029999999999202 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.5190702649997547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0008780000000055965 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5452009900000121,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009360000000048219 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.5271298590000697,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.000213999999997605 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.24056546500037257,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0070199999999999985 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.12668658800043886,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0062240000000004375 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.015962384999738788,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0015049999999999647 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01743713399991975,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0017950000000000188 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.5257493200001591,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028980000000009554 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.5413242830002218,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0028920000000035584 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.06030830199983939,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00675900000000032 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.05994715499969061,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00848600000000023 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.026157438000154798,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00214099999999956 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.028182059999835474,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0018820000000001058 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.5284910039999886,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0027160000000019946 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.5360038260000692,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002344000000000901 s\nthreads: undefined"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "committer": {
            "email": "horimoto@clear-code.com",
            "name": "Horimoto Yasuhiro",
            "username": "komainu8"
          },
          "distinct": true,
          "id": "be81926478a0b95635327041dd034015f926817f",
          "message": "Fix wrong condition",
          "timestamp": "2026-12-04T20:40:30+09:00",
          "tree_id": "ddba771ca9c097fb2fdbb75e9c40e6622bcc59b4",
          "url": "https://github.com/komainu8/groonga/commit/be81926478a0b95635327041dd034015f926817f"
        },
        "date": 1796384841817,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "stdio: json|json: load/data/multiple",
            "value": 0.2332658400000014,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.00879699999999993 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: load/data/short_text",
            "value": 0.17509162099997866,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0075789999999999885 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/multiple",
            "value": 0.011596751000013228,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0002869999999999817 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: select/olap/n_workers/multiple",
            "value": 0.010157865999957494,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0003429999999998712 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/filter",
            "value": 0.35999909799997454,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009809999999998986 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.37771757799998795,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0009600000000020148 s\nthreads: undefined"
          },
          {
            "name": "stdio: json|json: wal_recover/db/auto_recovery/column/index",
            "value": 1.1197476059999758,
            "unit": "s/iter",
            "extra": "iterations: 1\ncpu: 0.00021699999999719166 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/multiple",
            "value": 0.14882523399995762,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.006389999999999771 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: load/data/short_text",
            "value": 0.09032298000005312,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0051049999999998735 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/multiple",
            "value": 0.01190235099994652,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0013200000000000989 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: select/olap/n_workers/multiple",
            "value": 0.01187097300004325,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002369999999999914 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/filter",
            "value": 0.36845411100000547,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0031269999999996856 s\nthreads: undefined"
          },
          {
            "name": "http: json|json: sharding/logical_select/n_workers/filter",
            "value": 0.4006659710000804,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002949999999995623 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/multiple",
            "value": 0.04520280700000967,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007386999999999991 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: load/data/short_text",
            "value": 0.046853044000044974,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.007967999999999587 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/multiple",
            "value": 0.02021595700011858,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0020670000000006516 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: select/olap/n_workers/multiple",
            "value": 0.019256265000024086,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.002183999999999686 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/filter",
            "value": 0.37058811200006403,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0032300000000004547 s\nthreads: undefined"
          },
          {
            "name": "http: apache-arrow|apache-arrow: sharding/logical_select/n_workers/filter",
            "value": 0.414750955000045,
            "unit": "s/iter",
            "extra": "iterations: 5\ncpu: 0.0030039999999981193 s\nthreads: undefined"
          }
        ]
      }
    ]
  }
}