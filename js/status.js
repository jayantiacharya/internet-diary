
function explainStatus(code) {
  if (code === 200) {
    return "The website is working successfully.";
  } else if (code === 301) {
    return "The website has permanently moved to another address.";
  } else if (code === 401) {
    return "You need to log in to access this page.";
  } else if (code === 403) {
    return "Access is forbidden. You don't have permission.";
  } else if (code === 404) {
    return "The requested page could not be found.";
  } else {
    return "Unknown status code.";
  }
}

const codes = [200, 200, 302, 301, 200];

for (const code of codes) {
  console.log(code + ": " + explainStatus(code));
}
