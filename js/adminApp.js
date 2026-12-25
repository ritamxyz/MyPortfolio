import { defaultPortfolioData } from "./defaultData.js";
import {
  isFirebaseConfigured,
  loadPortfolioData,
  savePortfolioData,
  resetPortfolioData,
  uploadAssetFile,
  watchAuthState,
  signInAdmin,
  signOutAdmin,
  exportDataAsJson,
  importDataFromJson,
  readLocalPortfolioData
} from "./portfolioStore.js";

function createId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

window.adminDashboard = function () {
  return {
    dark: false,
    firebaseReady: isFirebaseConfigured(),
    authChecked: false,
    currentUser: null,
    loginForm: { email: "ritam.xyz.org@gmail.com", password: "" },
    loginError: "",
    activeTab: "sections",
    dataSource: "local",
    siteData: readLocalPortfolioData() || JSON.parse(JSON.stringify(defaultPortfolioData)),
    saving: false,
    uploadingField: "",
    statusMessage: "",
    statusType: "success",
    newSkillText: "",
    newCertDraft: {
      title: "",
      issuer: "",
      date: "",
      category: "course",
      skillsText: "",
      fileType: "image",
      fileUrl: "",
      previewUrl: "",
      verifyUrl: "",
      description: ""
    },
    newProjectDraft: {
      featured: false,
      title: "",
      category: "webapp",
      categoryLabel: "Web App",
      tagsText: "",
      year: String(new Date().getFullYear()),
      description: "",
      imageUrl: "",
      imageAlt: "",
      url: "case-study.html",
      liveUrl: "",
      repoUrl: "https://github.com/ritamxyz"
    },
    newServiceDraft: {
      title: "",
      description: "",
      darkCard: false
    },
    newReviewDraft: {
      quote: "",
      name: "",
      role: "",
      avatarUrl: "",
      darkCard: false
    },
    newBlogDraft: {
      category: "Dev",
      date: "",
      title: "",
      excerpt: "",
      imageUrl: "",
      url: "blog-article.html"
    },

    tabs: [
      { id: "sections", label: "Sections & Brand" },
      { id: "hero", label: "Hero" },
      { id: "work", label: "Projects" },
      { id: "certificates", label: "Certificates" },
      { id: "about", label: "About & Skills" },
      { id: "services", label: "Services" },
      { id: "reviews", label: "Reviews" },
      { id: "blog", label: "Blog" },
      { id: "contact", label: "Contact" },
      { id: "backup", label: "Backup" }
    ],

    get requiresLogin() {
      return this.firebaseReady && !this.currentUser;
    },

    showToast(message, type = "success") {
      this.statusMessage = message;
      this.statusType = type;
      setTimeout(() => {
        if (this.statusMessage === message) {
          this.statusMessage = "";
        }
      }, 3500);
    },

    async init() {
      this.dark = localStorage.getItem("theme") === "dark" ||
        (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
      this.$watch("dark", (v) => localStorage.setItem("theme", v ? "dark" : "light"));

      const loaded = await loadPortfolioData();
      this.siteData = loaded.data;
      this.dataSource = loaded.source;

      if (this.firebaseReady) {
        await watchAuthState((user) => {
          this.currentUser = user;
          this.authChecked = true;
        });
      } else {
        this.authChecked = true;
      }
    },

    async handleLogin() {
      this.loginError = "";
      try {
        await signInAdmin(this.loginForm.email.trim(), this.loginForm.password);
        this.loginForm.password = "";
        const loaded = await loadPortfolioData();
        this.siteData = loaded.data;
        this.dataSource = loaded.source;
        this.showToast("Signed in to Firebase.");
      } catch (err) {
        this.loginError = err.message || "Sign in failed.";
      }
    },

    async handleLogout() {
      await signOutAdmin();
      this.currentUser = null;
      this.showToast("Signed out.");
    },

    toggleSectionVisibility(sectionId) {
      const next = !this.siteData.visibility[sectionId];
      this.siteData.visibility[sectionId] = next;
      const navItem = (this.siteData.navLinks || []).find((l) => l.id === sectionId);
      if (navItem) {
        navItem.enabled = next;
      }
    },

    async saveAll() {
      this.saving = true;
      try {
        const res = await savePortfolioData(this.siteData);
        this.dataSource = res.savedTo;
        this.showToast(res.savedTo === "firebase" ? "Saved live to Firebase." : "Saved locally in browser.");
      } catch (err) {
        this.showToast(err.message || "Could not save changes.", "error");
      } finally {
        this.saving = false;
      }
    },

    async handleReset() {
      if (!confirm("Reset every section and item back to the default template?")) return;
      try {
        this.siteData = await resetPortfolioData();
        this.showToast("Reset to default data.");
      } catch (err) {
        this.showToast(err.message || "Reset failed.", "error");
      }
    },

    async uploadToTarget(event, targetObject, targetKey, folderName, fieldLabel) {
      const file = event.target.files?.[0];
      if (!file) return;
      this.uploadingField = fieldLabel;
      try {
        const res = await uploadAssetFile(file, folderName);
        targetObject[targetKey] = res.url;
        this.showToast(`Uploaded ${file.name} (${res.storageType}).`);
      } catch (err) {
        this.showToast(err.message || "Upload failed.", "error");
      } finally {
        this.uploadingField = "";
        event.target.value = "";
      }
    },

    async uploadCertFile(event, targetCert, isPreview = false) {
      const file = event.target.files?.[0];
      if (!file) return;
      this.uploadingField = isPreview ? "certPreview" : "certFile";
      try {
        const res = await uploadAssetFile(file, "certificates");
        if (isPreview) {
          targetCert.previewUrl = res.url;
        } else {
          targetCert.fileUrl = res.url;
          targetCert.fileType = file.type === "application/pdf" ? "pdf" : "image";
          if (targetCert.fileType === "image" && !targetCert.previewUrl) {
            targetCert.previewUrl = res.url;
          }
        }
        this.showToast(`Uploaded ${file.name} (${res.storageType}).`);
      } catch (err) {
        this.showToast(err.message || "Certificate upload failed.", "error");
      } finally {
        this.uploadingField = "";
        event.target.value = "";
      }
    },

    parseCommaList(text) {
      return String(text || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    },

    formatCommaList(arr) {
      return Array.isArray(arr) ? arr.join(", ") : "";
    },

    updateArrayFromComma(obj, key, rawText) {
      obj[key] = this.parseCommaList(rawText);
    },

    addHeroStat() {
      this.siteData.hero.stats.push({ value: "0", label: "Label" });
    },

    removeHeroStat(index) {
      this.siteData.hero.stats.splice(index, 1);
    },

    addSkill() {
      const trimmed = this.newSkillText.trim();
      if (!trimmed) return;
      this.siteData.about.skills.push(trimmed);
      this.newSkillText = "";
    },

    removeSkill(index) {
      this.siteData.about.skills.splice(index, 1);
    },

    addProject() {
      if (!this.newProjectDraft.title.trim()) {
        this.showToast("Enter a project title first.", "error");
        return;
      }
      const tags = this.parseCommaList(this.newProjectDraft.tagsText);
      this.siteData.work.items.unshift({
        id: createId("proj"),
        featured: Boolean(this.newProjectDraft.featured),
        title: this.newProjectDraft.title.trim(),
        category: this.newProjectDraft.category.trim() || "webapp",
        categoryLabel: this.newProjectDraft.categoryLabel.trim() || "Web App",
        tags: tags.length ? tags : ["Web"],
        year: this.newProjectDraft.year.trim() || String(new Date().getFullYear()),
        description: this.newProjectDraft.description.trim(),
        imageUrl: this.newProjectDraft.imageUrl.trim() || "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80",
        imageAlt: this.newProjectDraft.imageAlt.trim() || this.newProjectDraft.title.trim(),
        url: this.newProjectDraft.url.trim() || "case-study.html",
        liveUrl: this.newProjectDraft.liveUrl.trim(),
        repoUrl: this.newProjectDraft.repoUrl.trim()
      });
      this.newProjectDraft = {
        featured: false,
        title: "",
        category: "webapp",
        categoryLabel: "Web App",
        tagsText: "",
        year: String(new Date().getFullYear()),
        description: "",
        imageUrl: "",
        imageAlt: "",
        url: "case-study.html",
        liveUrl: "",
        repoUrl: "https://github.com/ritamxyz"
      };
      this.showToast("Project added. Click Save Changes to publish.");
    },

    removeItem(list, index) {
      list.splice(index, 1);
    },

    moveItem(list, index, direction) {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= list.length) return;
      const temp = list[index];
      list[index] = list[targetIndex];
      list[targetIndex] = temp;
    },

    addCertificate() {
      if (!this.newCertDraft.title.trim()) {
        this.showToast("Enter a certificate title first.", "error");
        return;
      }
      this.siteData.certificates.items.unshift({
        id: createId("cert"),
        title: this.newCertDraft.title.trim(),
        issuer: this.newCertDraft.issuer.trim(),
        date: this.newCertDraft.date.trim(),
        category: this.newCertDraft.category.trim() || "course",
        skills: this.parseCommaList(this.newCertDraft.skillsText),
        fileType: this.newCertDraft.fileType || "image",
        fileUrl: this.newCertDraft.fileUrl.trim(),
        previewUrl: this.newCertDraft.previewUrl.trim() || (this.newCertDraft.fileType === "image" ? this.newCertDraft.fileUrl.trim() : ""),
        verifyUrl: this.newCertDraft.verifyUrl.trim(),
        description: this.newCertDraft.description.trim()
      });
      this.newCertDraft = {
        title: "",
        issuer: "",
        date: "",
        category: "course",
        skillsText: "",
        fileType: "image",
        fileUrl: "",
        previewUrl: "",
        verifyUrl: "",
        description: ""
      };
      this.showToast("Certificate added. Click Save Changes to publish.");
    },

    addService() {
      if (!this.newServiceDraft.title.trim()) return;
      this.siteData.services.items.push({
        id: createId("srv"),
        title: this.newServiceDraft.title.trim(),
        description: this.newServiceDraft.description.trim(),
        darkCard: Boolean(this.newServiceDraft.darkCard)
      });
      this.newServiceDraft = { title: "", description: "", darkCard: false };
    },

    addReview() {
      if (!this.newReviewDraft.name.trim()) return;
      this.siteData.reviews.items.push({
        id: createId("rev"),
        quote: this.newReviewDraft.quote.trim(),
        name: this.newReviewDraft.name.trim(),
        role: this.newReviewDraft.role.trim(),
        avatarUrl: this.newReviewDraft.avatarUrl.trim() || "https://i.pravatar.cc/80?img=11",
        darkCard: Boolean(this.newReviewDraft.darkCard)
      });
      this.newReviewDraft = { quote: "", name: "", role: "", avatarUrl: "", darkCard: false };
    },

    addBlogPost() {
      if (!this.newBlogDraft.title.trim()) return;
      this.siteData.blog.items.unshift({
        id: createId("post"),
        category: this.newBlogDraft.category.trim() || "Dev",
        date: this.newBlogDraft.date.trim(),
        title: this.newBlogDraft.title.trim(),
        excerpt: this.newBlogDraft.excerpt.trim(),
        imageUrl: this.newBlogDraft.imageUrl.trim() || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&q=80",
        url: this.newBlogDraft.url.trim() || "blog-article.html"
      });
      this.newBlogDraft = { category: "Dev", date: "", title: "", excerpt: "", imageUrl: "", url: "blog-article.html" };
    },

    exportBackup() {
      exportDataAsJson(this.siteData);
      this.showToast("Backup JSON downloaded.");
    },

    async importBackup(event) {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        this.siteData = await importDataFromJson(file);
        this.showToast("Backup imported. Click Save Changes to publish.");
      } catch {
        this.showToast("Invalid JSON backup file.", "error");
      } finally {
        event.target.value = "";
      }
    }
  };
};