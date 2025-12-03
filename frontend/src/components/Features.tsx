import {
  Beaker,
  Atom,
  Dna,
  Calculator,
  Users,
  BarChart,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const Features = () => {
  const { t } = useLanguage();
  const features = [
    {
      titleKey: "features.disciplines.physics.title",
      descriptionKey: "features.disciplines.physics.description",
      icon: <Atom className="w-8 h-8" />,
      color: "primary",
      shortName: "Physics",
      experiments: [],
    },
    {
      titleKey: "features.disciplines.chemistry.title",
      descriptionKey: "features.disciplines.chemistry.description",
      icon: <Beaker className="w-8 h-8" />,
      color: "secondary",
      shortName: "Chemistry",
      experiments: [],
    },
    {
      titleKey: "features.disciplines.biology.title",
      descriptionKey: "features.disciplines.biology.description",
      icon: <Dna className="w-8 h-8" />,
      color: "accent",
      shortName: "Biology",
      experiments: [],
    },
    {
      titleKey: "features.disciplines.math.title",
      descriptionKey: "features.disciplines.math.description",
      icon: <Calculator className="w-8 h-8" />,
      color: "info",
      shortName: "Mathematics",
      experiments: [],
    },
  ];

  const additionalFeatures = [
    {
      titleKey: "features.additional.collaboration.title",
      descriptionKey: "features.additional.collaboration.description",
      icon: <Users className="w-6 h-6" />,
    },
    {
      titleKey: "features.additional.progress.title",
      descriptionKey: "features.additional.progress.description",
      icon: <BarChart className="w-6 h-6" />,
    },
    {
      titleKey: "features.additional.curriculum.title",
      descriptionKey: "features.additional.curriculum.description",
      icon: <BookOpen className="w-6 h-6" />,
    },
  ];

  return (
    <section id="features" className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t('features.mainTitle')}{" "}
            <span className="text-primary">{t('features.mainTitleHighlight')}</span>
          </h2>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
            {t('features.mainSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300"
            >
              <div className="card-body">
                <div className="flex items-start gap-4">
                  <div className={`text-primary bg-primary/10 p-4 rounded-2xl`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="card-title text-2xl mb-3">
                      {t(feature.titleKey)}
                    </h3>
                    <p className="text-base-content/70 mb-4">
                      {t(feature.descriptionKey)}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {feature.experiments.map((exp, i) => (
                        <div
                          key={i}
                          className="badge badge-outline badge-primary"
                        >
                          {exp}
                        </div>
                      ))}
                    </div>

                    <button className="btn btn-primary btn-sm">
                      {t('features.exploreButton')} {feature.shortName}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {additionalFeatures.map((item, index) => (
            <div
              key={index}
              className="card bg-gradient-to-br from-primary/5 to-secondary/5 shadow-lg"
            >
              <div className="card-body items-center text-center">
                <div className="text-primary mb-3">{item.icon}</div>
                <h3 className="card-title text-lg">{t(item.titleKey)}</h3>
                <p className="text-sm text-base-content/70">
                  {t(item.descriptionKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
