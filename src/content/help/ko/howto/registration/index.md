# 설치 및 등록 가이드

EmEditor는 여러 가지 방법으로 설치하고 등록할 수 있습니다. 환경에 맞는 방법을 선택하고 해당 섹션의 단계를 따르십시오. 이 페이지는 EmEditor for Windows에 대한 것입니다. Mac에 대해서는 [EmEditor for Mac](../mac/index) 및 [EmEditor for Mac을 등록하려면](../mac/mac_registration)을 참조하십시오.

| 방법 | 배포 유형 | 업데이트 | 대상 |
|---|---|---|---|
| Microsoft Store | 사용자별 | 자동 | 빠른 설정 |
| 사용자별 설치 | 사용자별 | 자동 | 고급 사용자 |
| 컴퓨터별 설치 | 컴퓨터별 | 수동 | IT 관리자 |
| [휴대용 버전](../portable/index) | 없음 | 수동 | USB 드라이브에서 사용 |

## Microsoft Store (사용자별)

EmEditor를 사용하기 시작하는 가장 쉬운 방법이며, 개인 사용자에게 권장합니다.

1. [Microsoft Store의 EmEditor 페이지](https://apps.microsoft.com/detail/9nblggh537df)를 열고 설치합니다.
2. 무료 평가판을 사용합니다. 평가판이 끝나면 EmEditor가 구독을 구입할 수 있는 Microsoft Store로 안내합니다.

- 새 버전이 나오면 EmEditor가 자동으로 업데이트됩니다.

## 사용자별 설치

이 방법은 현재 Windows 사용자에 대해서만 EmEditor를 설치합니다. Emurasoft에서 직접 다운로드하려는 개인 사용자를 위한 방법입니다.

1. [다운로드 페이지](https://www.emeditor.com/download/)에서 `emeditor64.appinstaller`를 다운로드합니다.
2. `emeditor64.appinstaller`를 실행하여 현재 사용자용 EmEditor를 설치합니다.
3. [EmEditor 구독을 구입](https://www.emeditor.com/buy/)합니다.
4. EmEditor에서 **도움말** > **등록 정보**를 선택하고 **로그인/등록 키 입력**을 클릭합니다.
5. **제품 등록** 대화 상자에서 다음 중 하나를 수행합니다.
   - **등록 키 입력**을 선택하고 전자 메일로 받은 키를 입력합니다.
   - **로그인**을 선택하고 Emurasoft 고객 센터 자격 증명으로 로그인합니다.

참고

- 새 버전이 나오면 EmEditor가 자동으로 업데이트됩니다.
- 라이선스 등록을 해제하려면 **도움말** > **등록 정보**를 사용합니다.

## 컴퓨터별 설치

이 방법은 컴퓨터 전체에 EmEditor를 설치하여 같은 Windows 시스템의 모든 사용자가 사용할 수 있게 합니다. 라이선스는 컴퓨터별로 등록되므로 컴퓨터 한 대에 한 번만 등록하면 됩니다. IT 관리자를 위한 방법입니다.

1. [다운로드 페이지](https://www.emeditor.com/download/)의 **기타 다운로드 옵션** 섹션에서 최신 `.msix` 설치 프로그램을 다운로드합니다. [Emurasoft 고객 센터](https://support.emeditor.com/en/account/downloads)에서도 최신 설치 프로그램을 받을 수 있습니다.
2. **관리자 권한의 PowerShell**에서 다음 명령을 실행하여 모든 사용자용으로 패키지를 프로비저닝합니다.

```powershell
Add-AppxProvisionedPackage -PackagePath path\to\emed64_x.x.x.msix -Online -SkipLicense
```

3. [EmEditor 구독을 구입](https://www.emeditor.com/buy/)합니다.
4. 다음 [명령](../file/file_commandline)을 실행하여 컴퓨터에 라이선스를 등록합니다. 이전 단계에서 `emeditor.exe`를 `PATH`에서 사용할 수 있게 되었습니다. 사용자 계정 컨트롤(UAC) 확인 메시지가 나타나면 확인하여 EmEditor가 등록 데이터를 `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`에 쓸 수 있도록 합니다.

```powershell
emeditor /register /regname "Your Name" /regemail "example@example.com" /regkey "Registration Key" /reglabel "Device label"
```

5. VM 이미지를 배포하는 경우 이 시점에서 VM의 스냅샷을 만들 수 있습니다. 이 단계에서 만든 스냅샷에서 EmEditor를 사용하기 시작해도 안전합니다.
6. 레지스트리에 저장된 등록 토큰은 1년 후에 만료됩니다. 1년 더 갱신하려면 `emeditor /registerrenew`를 실행합니다. EmEditor를 업데이트할 때마다 이 명령을 실행하는 것을 권장합니다.

참고

- 사용자가 Windows에 로그인하면 해당 사용자용 EmEditor가 자동으로 프로비저닝됩니다. 사용자 설정은 사용자 고유의 레지스트리 항목에 저장됩니다.
- 사용자가 EmEditor를 시작하면 컴퓨터 전체 레지스트리 항목에서 등록 데이터를 읽으므로 사용자별 등록이 필요하지 않습니다.
- 컴퓨터별 설치는 자동으로 업데이트되지 않습니다. 업데이트하려면 새 `.msix` 설치 프로그램으로 2단계를 반복합니다.
- 라이선스 등록을 해제하려면 `emeditor /unregister`를 사용합니다.

## 참조

- [휴대용 버전을 사용하려면](../portable/index)
- [구독을 구입하고 로그인하려면](../stripe_sign_in/index)
- [EmEditor를 업데이트하거나 제거하려면](../update/index)
- [라이선스를 다른 컴퓨터로 옮기려면](../license_move/index)
- [EmEditor Free를 사용하려면](../free/index)
