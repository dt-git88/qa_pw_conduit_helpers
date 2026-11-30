import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';

let viewArticlePage;
let editArticlePage;
let article;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  editArticlePage = new EditArticlePage(page);
  article = generateNewArticleData();

  await signUpUser(page, generateNewUserData());
  await createNewArticle(page, article);
});

test('Edit the article title for the existing article', async ({ page }) => {
  const newTitle = generateNewArticleData().title;

  await viewArticlePage.clickEditArticleButton();
  await editArticlePage.assertTitleFieldHasValue(article.title);
  await editArticlePage.fillTitleField(newTitle);
  await editArticlePage.clickUpdateArticleButton();

  await page.waitForURL(url => !url.pathname.includes('/editor/'));
  await page.reload();

  await viewArticlePage.assertArticleTitleIsVisible(newTitle);
});
