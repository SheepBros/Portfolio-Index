# Unity Client Developer | Portfolio

## 프로젝트 목록

| 프로젝트 | 분야 | 주요 내용 |
|---|---|---|
| [elemental-bag-portfolio](https://github.com/SheepBros/elemental-bag-portfolio) | AI 활용 개발 | AI 협업을 통한 게임 개발 및 개발 워크플로우 |
| [UnityJenkinsCICD](https://github.com/SheepBros/UnityJenkinsCICD) | CI/CD | Jenkins 기반 Unity 테스트 및 빌드 자동화 |
| [DOTS-Portfolio](https://github.com/SheepBros/DOTS-Portfolio) | DOTS / ECS | Unity ECS, Job System, Burst 활용 |
| [SimpleDI](https://github.com/SheepBros/SimpleDI) | DI Framework | Unity용 경량 의존성 주입 라이브러리 자체 구현 |
| [SampleProject](https://github.com/SheepBros/SampleProject) | Architecture / UI | SimpleDI와 UISystem을 활용한 UI 아키텍처 샘플 |

---

## 프로젝트 소개

### 1. [elemental-bag-portfolio](https://github.com/SheepBros/elemental-bag-portfolio)

**AI-Assisted Development / Unity 6 / Game Architecture**

AI를 개발 보조 도구로 적극 활용하여 제작 중인 PC용 2D 백빌딩 로그라이크 게임입니다.

단순히 AI로 코드를 생성하는 것이 아니라, 요구사항 정의부터 구조 설계, 구현 지시, 결과 검토 및 검증까지의 개발 과정을 정리했습니다.

- GPT 및 Codex를 활용한 개발 워크플로우
- VContainer 기반 의존성 및 Lifetime 관리
- Excel / Luban 기반 콘텐츠 데이터 파이프라인
- 실제 개발 과정에서 사용한 AI 작업 프롬프트 및 사례 정리

### 2. [UnityJenkinsCICD](https://github.com/SheepBros/UnityJenkinsCICD)

**CI/CD / Jenkins / Android / iOS**

Unity 프로젝트의 자동 테스트와 멀티플랫폼 빌드를 위해 직접 구축한 Jenkins 기반 CI/CD 샘플 프로젝트입니다.

Windows 및 macOS Agent를 구성하고 GitHub Webhook과 연동하여 브랜치 및 실행 환경에 따른 테스트·빌드 정책을 구현했습니다.

- Jenkins Multibranch Pipeline 구성
- GitHub Push / PR 이벤트 기반 자동 테스트
- Unity EditMode / PlayMode 테스트 자동화
- Android APK 및 iOS IPA 빌드·서명·아티팩트 보관
- Dev / Prod 환경별 테스트 실패 처리 정책

현재 스토어 자동 배포 이전까지의 테스트 및 빌드 자동화 과정을 다룹니다.

### 3. [DOTS-Portfolio](https://github.com/SheepBros/DOTS-Portfolio)

**Unity DOTS / ECS / Job System / Burst**

Unity DOTS 기술을 학습하고 실제 게임 로직에 적용하기 위해 제작한 샘플 프로젝트입니다.

ECS 기반으로 플레이어 이동, 적 생성 및 추적, 투사체 발사, 충돌 처리 등의 게임 시스템을 구현했습니다.

- Entity / Component / System 기반 게임 로직 구성
- IJobEntity 및 Burst를 활용한 병렬 처리
- EntityCommandBuffer를 통한 Entity 생성 및 제거
- 기존 Unity 애플리케이션 구조와 ECS 시스템 연동

### 4. [SimpleDI](https://github.com/SheepBros/SimpleDI)

**C# / Dependency Injection / Reflection**

Zenject 등의 DI 프레임워크에서 사용되는 개념과 동작 방식을 이해하고, Unity 환경에 필요한 기본 기능을 직접 구현한 경량 의존성 주입 라이브러리입니다.

- Container 기반 의존성 등록 및 조회
- Reflection과 Attribute를 이용한 Method Injection
- SceneContext / PersistentContext를 통한 Scope 분리
- Installer 기반 의존성 구성 및 부모 Container 탐색

### 5. [SampleProject](https://github.com/SheepBros/SampleProject)

**Unity / MVVM / SimpleDI / UISystem**

직접 제작한 SimpleDI와 UISystem을 조합하여 UI 구조와 시스템 간 의존성 분리를 구현한 샘플 프로젝트입니다.

- MVVM 형태의 View / ViewModel / Manager 계층 분리
- SimpleDI를 이용한 시스템 간 의존성 관리
- Screen / Popup 기반 UI 구조 및 화면 전환
- UI와 비즈니스 로직의 분리를 통한 유지보수성 개선

SimpleDI와 SampleProject는 Unity 2018 LTS 환경을 기반으로 제작한 프로젝트입니다.

---

## GitHub

**[SheepBros GitHub Profile](https://github.com/SheepBros)**

각 프로젝트의 상세 구현 내용과 코드는 해당 Repository에서 확인할 수 있습니다.
